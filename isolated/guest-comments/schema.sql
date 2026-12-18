-- সাহিত্য বাতায়ন: Guest Comment-এর আলাদা SQL migration draft
-- এটি শুধু SQL ফাইল। কোনো ডেটাবেসে চালানো হয়নি।
-- চালানোর আগে বর্তমান schema/enum/policy পুনরায় যাচাই করতে হবে।

begin;

create table public.comment_private_details (
  comment_id uuid primary key references public.comments(id) on delete cascade,
  email text not null check (char_length(email) between 3 and 254),
  created_at timestamptz not null default now()
);

alter table public.comment_private_details enable row level security;

-- ই-মেইল টেবিলে anon/authenticated/public-এর কোনো সরাসরি অধিকার থাকবে না।
revoke all on table public.comment_private_details from public, anon, authenticated;

create function public.submit_guest_comment(
  p_article_id uuid,
  p_parent_id uuid,
  p_author_name text,
  p_email text,
  p_body text
)
returns jsonb
language plpgsql
security invoker
set search_path = public, pg_temp
as $function$
declare
  v_name text;
  v_email text;
  v_body text;
  v_comment_id uuid;
begin
  v_name := regexp_replace(btrim(coalesce(p_author_name, '')), '[[:space:]]+', ' ', 'g');
  v_email := lower(btrim(coalesce(p_email, '')));
  v_body := btrim(coalesce(p_body, ''));

  if char_length(v_name) < 2 or char_length(v_name) > 80 or v_name ~ '[<>]' then
    return jsonb_build_object('ok', false, 'message', 'নাম সঠিক নয়।');
  end if;

  if char_length(v_email) > 254 or v_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' then
    return jsonb_build_object('ok', false, 'message', 'ই-মেইল ঠিকানা সঠিক নয়।');
  end if;

  if char_length(v_body) < 3 or char_length(v_body) > 2000 then
    return jsonb_build_object('ok', false, 'message', 'মন্তব্যের দৈর্ঘ্য সঠিক নয়।');
  end if;

  -- কেবল প্রকাশিত লেখায় অতিথি মন্তব্য গ্রহণ করা হবে।
  if not exists (
    select 1 from public.articles a
    where a.id = p_article_id and a.status::text = 'published'
  ) then
    return jsonb_build_object('ok', false, 'message', 'লেখাটি পাওয়া যায়নি বা মন্তব্য গ্রহণ করছে না।');
  end if;

  -- উত্তর হলে parent একই লেখার এবং অনুমোদিত মন্তব্য হতে হবে।
  if p_parent_id is not null and not exists (
    select 1
    from public.comments c
    where c.id = p_parent_id
      and c.article_id = p_article_id
      and c.status::text = 'approved'
      -- Public UI supports root, reply, and reply-to-reply only.
      -- Reject a reply whose parent is already at the deepest visible level.
      and (
        c.parent_id is null
        or exists (
          select 1
          from public.comments root
          where root.id = c.parent_id
            and root.article_id = p_article_id
            and root.parent_id is null
            and root.status::text = 'approved'
        )
      )
  ) then
    return jsonb_build_object('ok', false, 'message', 'যে মন্তব্যের উত্তর দিচ্ছেন, সেটি গ্রহণযোগ্য নয়।');
  end if;

  insert into public.comments (
    article_id, parent_id, author_id, author_name, body, status
  ) values (
    p_article_id, p_parent_id, null, v_name, v_body, 'pending'
  )
  returning id into v_comment_id;

  insert into public.comment_private_details (comment_id, email)
  values (v_comment_id, v_email);

  return jsonb_build_object('ok', true);
end;
$function$;

-- RPC সরাসরি anonymous/authenticated browser client থেকে চালানো যাবে না।
revoke all on function public.submit_guest_comment(uuid, uuid, text, text, text)
  from public, anon, authenticated;
grant execute on function public.submit_guest_comment(uuid, uuid, text, text, text)
  to service_role;
grant insert on table public.comment_private_details to service_role;

commit;
