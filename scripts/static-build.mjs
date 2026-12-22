import {rename,rm} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
// Keep Vercel server-side source in repository; temporarily exclude API from static preview.
await rm('.next',{recursive:true,force:true});
await rename('app/api','.static-api-hold');
let result;
try{
 result=spawnSync(process.execPath,['node_modules/next/dist/bin/next','build'],{stdio:'inherit',env:{...process.env,STATIC_PREVIEW:'1',NEXT_PUBLIC_CONTACT_API:'0',NEXT_TELEMETRY_DISABLED:'1'}});
}finally{await rename('.static-api-hold','app/api')}
process.exit(result?.status??1);
