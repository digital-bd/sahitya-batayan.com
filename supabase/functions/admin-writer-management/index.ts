import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"GET, OPTIONS","Content-Type":"application/json"};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers});
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers});
 if(req.method!=="GET")return json({error:"Method not allowed"},405);
 const token=(req.headers.get("Authorization")||"").replace(/^Bearer\s+/i,"").trim();
 if(!token)return json({error:"Authentication required"},401);
 const url=Deno.env.get("SUPABASE_URL"),anon=Deno.env.get("SUPABASE_ANON_KEY"),service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 if(!url||!anon||!service)return json({error:"Server configuration is incomplete"},500);
 const auth=createClient(url,anon,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:userData,error:authErr}=await auth.auth.getUser(token);
 if(authErr||!userData.user)return json({error:"Invalid or expired session"},401);
 const admin=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:caller,error:roleErr}=await admin.from("profiles").select("role").eq("id",userData.user.id).maybeSingle();
 if(roleErr)return json({error:"Could not verify administrator role"},500);
 if(caller?.role!=="admin")return json({error:"Admin access only"},403);
 const {data:writers,error:writerErr}=await admin.from("profiles").select("id,display_name,username,role,created_at,free_approval_status,free_approval_granted_at").eq("role","writer").order("display_name");
 if(writerErr)return json({error:"Could not load writer profiles"},500);
 const ids=(writers||[]).map(w=>w.id), articles:Array<{id:string;author_id:string;status:string;submitted_at:string|null;created_at:string}>=[];
 if(ids.length)for(let from=0;;from+=1000){const {data,error}=await admin.from("articles").select("id,author_id,status,submitted_at,created_at").in("author_id",ids).range(from,from+999);if(error)return json({error:"Could not load writer article statistics"},500);articles.push(...(data||[]));if(!data||data.length<1000)break;}
 const cutoff=Date.now()-30*86400000, counts:Record<string,Record<string,number>>={}, activeIds=new Set<string>();
 for(const id of ids)counts[id]={total:0,published:0,pending:0,rejected:0,draft:0,revision_requested:0,archived:0};
 for(const a of articles){const c=counts[a.author_id];if(!c)continue;const submitted=a.status!=="draft";if(submitted){c.total++;if(Object.prototype.hasOwnProperty.call(c,a.status))c[a.status]++;const date=a.submitted_at||a.created_at;if(date&&new Date(date).getTime()>=cutoff)activeIds.add(a.author_id);}else c.draft++;}
 const writersWithEmail=await Promise.all((writers||[]).map(async w=>{const {data,error}=await admin.auth.admin.getUserById(w.id);return {...w,email:error?null:(data.user?.email??null),article_counts:counts[w.id]};}));
 return json({stats:{total_writers:writersWithEmail.length,active_writers:activeIds.size,new_writers_30d:(writers||[]).filter(w=>w.created_at&&new Date(w.created_at).getTime()>=cutoff).length,total_submitted_articles:articles.filter(a=>a.status!=="draft").length},writers:writersWithEmail});
});