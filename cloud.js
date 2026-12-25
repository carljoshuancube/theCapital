/* Shared by the board and the admin page. These addresses are public; the database only lets signed-in editors save. */
const CLOUD={auth:'https://ep-fragrant-mode-bhah9qen.neonauth.c-10.eu-central-1.aws.neon.tech/neondb/auth',api:'https://ep-fragrant-mode-bhah9qen.apirest.c-10.eu-central-1.aws.neon.tech/neondb/rest/v1',anon:null};
CLOUD.exp=t=>{try{return JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).exp*1000}catch(e){return 0}};
CLOUD.fresh=t=>t&&CLOUD.exp(t)-Date.now()>60000;
CLOUD.guest=async()=>{if(CLOUD.fresh(CLOUD.anon))return CLOUD.anon;const r=await fetch(CLOUD.auth+'/token/anonymous',{credentials:'omit'}),j=await r.json().catch(()=>null),t=r.headers.get('set-auth-jwt')||j?.token||j?.access_token||j?.data?.token;if(!t)throw Error('No guest token');return CLOUD.anon=t};
CLOUD.call=async(path,opt={},tok)=>{const h={Authorization:'Bearer '+(tok||await CLOUD.guest()),Accept:'application/json',...opt.headers};if(opt.body)h['Content-Type']='application/json';const r=await fetch(CLOUD.api+path,{method:opt.method||'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined}),x=await r.text();let j=null;try{j=x?JSON.parse(x):null}catch(e){}if(!r.ok){const e=Error(j?.message||'Error '+r.status);e.status=r.status;throw e}return j};
CLOUD.ids=o=>[...new Set([...JSON.stringify(o).matchAll(/"m:([0-9a-f-]{36})"/g)].map(m=>m[1]))];
CLOUD.media=async(ids,into)=>{ids=ids.filter(i=>!into[i]);for(let k=0;k<ids.length;k+=12){const a=await CLOUD.call('/media?select=id,data&id=in.('+ids.slice(k,k+12).join()+')');for(const r of a)if(/^data:image\/(webp|jpeg|png);base64,/.test(r.data))into[r.id]=r.data}return into};
CLOUD.load=async()=>{const o={};for(const r of await CLOUD.call('/cms?select=key,data'))o[r.key]=r.data;return o};
