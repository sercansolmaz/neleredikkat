// Run: node --experimental-strip-types scripts/test-admin-login.mjs
import assert from 'node:assert/strict';
import worker from '../worker/index.js';
const fallback='/admin/missing-searches/';
const logs=new Map();
const env={
 ADMIN_PASSWORD:'local-test-only',
 ND_LOGS:{get:async k=>logs.get(k)??null,put:async(k,v)=>{logs.set(k,v)}},
 ASSETS:{fetch:async()=>new Response('admin')}
};
const login=(password,next)=>{
 logs.clear();
 const body=new URLSearchParams({password});
 if(next!==undefined)body.set('next',next);
 return worker.fetch(new Request('https://neleredikkat.com/admin/login',{method:'POST',body}),env);
};
const field=html=>html.match(/name="next" value="([^\n]*)">/)[1];
for(const bad of ['/admin"><script>alert(1)</script>','/admin/"onfocus="x','/admin/\r\nX-Test: 1','/admin/../','//evil.example/','https://evil.example/','/adminevil/','']){
 const failed=await login('wrong',bad);
 assert.equal(failed.status,401);
 assert.equal(field(await failed.text()),fallback,bad);
 const passed=await login(env.ADMIN_PASSWORD,bad);
 assert.equal(passed.status,302);
 assert.equal(passed.headers.get('Location'),fallback,bad);
}
for(const good of [undefined,'/admin/',fallback]){
 const passed=await login(env.ADMIN_PASSWORD,good);
 assert.equal(passed.headers.get('Location'),good??fallback);
 const cookie=passed.headers.get('Set-Cookie').split(';')[0];
 const page=await worker.fetch(new Request('https://neleredikkat.com'+fallback,{headers:{cookie}}),env);
 assert.equal(page.status,200);
}
const gate=await worker.fetch(new Request('https://neleredikkat.com/admin/%22%3E%3Cscript%3E/'),env);
assert.equal(gate.status,401);
assert.equal(field(await gate.text()),fallback);
console.log('Admin login OK');
