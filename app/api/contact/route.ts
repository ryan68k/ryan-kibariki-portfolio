import {NextResponse} from 'next/server';
const noStore={'Cache-Control':'no-store'};
const fail=(status:number,message:string)=>NextResponse.json({error:message},{status,headers:noStore});
const clean=(v:unknown,n:number)=>typeof v==='string'&&v.trim().length<=n?v.trim():'';
export async function POST(request:Request){
 if(!process.env.RESEND_API_KEY||!process.env.CONTACT_FROM||!process.env.CONTACT_TO||!process.env.NEXT_PUBLIC_SITE_URL)return fail(503,'Contact service not configured.');
 const origin=request.headers.get('origin');
 let allowed:string;
 try{allowed=new URL(process.env.NEXT_PUBLIC_SITE_URL).origin;}catch{return fail(503,'Contact service not configured.')}
 if(origin!==allowed)return fail(403,'Origin not allowed.');
 if(!request.headers.get('content-type')?.startsWith('application/json'))return fail(415,'JSON required.');
 const raw=await request.text();
 if(raw.length>12000)return fail(413,'Message too large.');
 let body:Record<string,unknown>;
 try{body=JSON.parse(raw);if(!body||typeof body!=='object'||Array.isArray(body))throw Error();}catch{return fail(400,'Invalid request.')}
 const name=clean(body.name,90),email=clean(body.email,180),subject=clean(body.subject,120),message=clean(body.message,3000);
 if(body.website)return fail(400,'Invalid form submission.');
 if(!name||!email||!subject||!message||!/^\S+@\S+\.\S+$/.test(email)||/[\r\n]/.test(subject+email))return fail(400,'Check required fields.');
 try{
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.CONTACT_FROM,to:[process.env.CONTACT_TO],reply_to:email,subject:'Portfolio inquiry: '+subject,text:'Name: '+name+'\nEmail: '+email+'\n\n'+message}),signal:AbortSignal.timeout(10000)});
  if(!response.ok)return fail(502,'Email provider did not accept message.');
  return NextResponse.json({ok:true},{headers:noStore});
 }catch{return fail(502,'Email delivery unavailable.')}
}
