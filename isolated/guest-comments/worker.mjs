// সাহিত্য বাতায়ন — আলাদা Guest Comments API
// এই Worker পুরোনো ই-পেপার/নোটিশ Worker-এর অংশ নয়। আলাদা Worker হিসেবে deploy করতে হবে.
// Required secrets/vars: TURNSTILE_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ALLOWED_ORIGIN
// Required binding: COMMENT_LIMITER (Cloudflare Rate Limiting binding)

const JSON_HEADERS = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

function response(data, status, origin) {
  const headers = new Headers(JSON_HEADERS);
  if (origin) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Vary", "Origin");
  }
  return new Response(JSON.stringify(data), { status, headers });
}

function validUuid(value) {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN;
    const origin = request.headers.get("Origin");

    if (!allowedOrigin || origin !== allowedOrigin) {
      return response({ ok: false, message: "অনুমোদিত উৎস নয়।" }, 403);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": allowedOrigin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "600",
          "Vary": "Origin"
        }
      });
    }

    if (request.method !== "POST") {
      return response({ ok: false, message: "শুধু POST অনুরোধ গ্রহণযোগ্য।" }, 405, allowedOrigin);
    }

    // Rate limiter binding না থাকলে fail closed — CAPTCHA একা যথেষ্ট নয়।
    if (!env.COMMENT_LIMITER || typeof env.COMMENT_LIMITER.limit !== "function") {
      return response({ ok: false, message: "মন্তব্য সেবা সাময়িকভাবে প্রস্তুত নয়।" }, 503, allowedOrigin);
    }

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    try {
      const limit = await env.COMMENT_LIMITER.limit({ key: ip });
      if (!limit.success) {
        return response({ ok: false, message: "অল্প সময়ে অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।" }, 429, allowedOrigin);
      }
    } catch {
      // Rate limiter ব্যর্থ হলে fail closed — সীমাহীন অনুরোধ গ্রহণ নয়।
      return response({ ok: false, message: "মন্তব্য সেবা সাময়িকভাবে প্রস্তুত নয়।" }, 503, allowedOrigin);
    }

    const contentType = (request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
    if (contentType !== "application/json") {
      return response({ ok: false, message: "অনুরোধের ধরন সঠিক নয়।" }, 415, allowedOrigin);
    }

    let input;
    try {
      const declaredLength = Number(request.headers.get("Content-Length") || 0);
      if (declaredLength > 12000) {
        return response({ ok: false, message: "অনুরোধটি অনেক বড়।" }, 413, allowedOrigin);
      }
      if (!request.body) {
        return response({ ok: false, message: "অনুরোধটি সঠিক নয়।" }, 400, allowedOrigin);
      }
      const reader = request.body.getReader();
      const chunks = [];
      let total = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > 12000) {
          await reader.cancel();
          return response({ ok: false, message: "অনুরোধটি অনেক বড়।" }, 413, allowedOrigin);
        }
        chunks.push(value);
      }
      const bytes = new Uint8Array(total);
      let offset = 0;
      for (const chunk of chunks) {
        bytes.set(chunk, offset);
        offset += chunk.byteLength;
      }
      const rawBody = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      input = JSON.parse(rawBody);
    } catch {
      return response({ ok: false, message: "অনুরোধটি সঠিক নয়।" }, 400, allowedOrigin);
    }

    const articleId = input?.articleId;
    const parentId = input?.parentId || null;
    const name = typeof input?.name === "string" ? input.name.trim().replace(/\s+/g, " ") : "";
    const email = typeof input?.email === "string" ? input.email.trim().toLowerCase() : "";
    const body = typeof input?.body === "string" ? input.body.trim() : "";
    const token = typeof input?.turnstileToken === "string" ? input.turnstileToken : "";

    if (!validUuid(articleId) || (parentId !== null && !validUuid(parentId))) {
      return response({ ok: false, message: "লেখার পরিচিতি সঠিক নয়।" }, 400, allowedOrigin);
    }
    if (name.length < 2 || name.length > 80 || /[<>]/.test(name)) {
      return response({ ok: false, message: "নাম ২–৮০ অক্ষরের মধ্যে লিখুন।" }, 400, allowedOrigin);
    }
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return response({ ok: false, message: "সঠিক ই-মেইল ঠিকানা লিখুন।" }, 400, allowedOrigin);
    }
    if (body.length < 3 || body.length > 2000) {
      return response({ ok: false, message: "মন্তব্য ৩–২০০০ অক্ষরের মধ্যে লিখুন।" }, 400, allowedOrigin);
    }
    if (!token || token.length > 2048) {
      return response({ ok: false, message: "নিরাপত্তা যাচাই সম্পন্ন করুন।" }, 400, allowedOrigin);
    }

    if (!env.TURNSTILE_SECRET || !env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
      return response({ ok: false, message: "মন্তব্য সেবা সাময়িকভাবে প্রস্তুত নয়।" }, 503, allowedOrigin);
    }

    // CAPTCHA token Cloudflare-এ server-side যাচাই করা হয়।
    const verifyBody = new URLSearchParams({
      secret: env.TURNSTILE_SECRET,
      response: token,
      remoteip: ip
    });
    let captcha;
    try {
      const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: verifyBody
      });
      if (!check.ok) {
        return response({ ok: false, message: "নিরাপত্তা যাচাই করা যায়নি। আবার চেষ্টা করুন।" }, 502, allowedOrigin);
      }
      captcha = await check.json();
    } catch {
      return response({ ok: false, message: "নিরাপত্তা যাচাই করা যায়নি। আবার চেষ্টা করুন।" }, 502, allowedOrigin);
    }
    if (!captcha?.success || captcha.hostname !== new URL(allowedOrigin).hostname || captcha.action !== "guest_comment") {
      return response({ ok: false, message: "নিরাপত্তা যাচাই ব্যর্থ হয়েছে। আবার চেষ্টা করুন।" }, 400, allowedOrigin);
    }

    // Service-role key শুধু Worker secret-এ থাকবে; কখনো ব্রাউজারে নয়।
    let saved;
    try {
      const base = env.SUPABASE_URL.replace(/\/$/, "");
      const result = await fetch(base + "/rest/v1/rpc/submit_guest_comment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": env.SUPABASE_SERVICE_ROLE_KEY,
          "Authorization": "Bearer " + env.SUPABASE_SERVICE_ROLE_KEY
        },
        body: JSON.stringify({
          p_article_id: articleId,
          p_parent_id: parentId,
          p_author_name: name,
          p_email: email,
          p_body: body
        })
      });
      if (!result.ok) {
        // Database response বা ব্যক্তিগত তথ্য ক্লায়েন্টকে ফেরত দেওয়া হয় না।
        return response({ ok: false, message: "মন্তব্য জমা হয়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।" }, 400, allowedOrigin);
      }
      saved = await result.json();
    } catch {
      return response({ ok: false, message: "মন্তব্য জমা হয়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।" }, 502, allowedOrigin);
    }

    if (!saved?.ok) {
      return response({ ok: false, message: saved?.message || "মন্তব্য জমা দেওয়া যায়নি।" }, 400, allowedOrigin);
    }
    return response({ ok: true, message: "ধন্যবাদ! মন্তব্য জমা হয়েছে। সম্পাদকের অনুমোদনের পর প্রকাশিত হবে।" }, 200, allowedOrigin);
  }
};
