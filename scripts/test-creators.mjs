import { refinements } from '../worker/amazon.js';
import assert from 'node:assert/strict';
import {departments} from '../src/data/departments.ts';
import {getAmazonSearches} from '../src/data/amazonSearches.ts';
const groups=departments.flatMap(d=>d.groups);
assert(groups.flatMap(g=>g.guides).some(id=>getAmazonSearches(id).length));
for(const g of groups) if(g.index==='-')assert(g.guides.every(id=>!getAmazonSearches(id).length));
const fake={CREATORS_TR_ID:'test',CREATORS_TR_SECRET:'test'};
let calls=0;
const original=globalThis.fetch;
globalThis.fetch=async(url,options)=>{
  calls++;
  if(calls===1){
    assert.equal(url,'https://api.amazon.co.uk/auth/o2/token');
    return Response.json({access_token:'mock',expires_in:3600});
  }
  assert.equal(url,'https://creatorsapi.amazon/catalog/v1/searchItems');
  assert.equal(options.headers['x-marketplace'],'www.amazon.com.tr');
  const body=JSON.parse(options.body);
  assert.equal(body.partnerTag,'neleredikkat-21');
  assert.equal(body.searchIndex,'Books');
  assert.equal(body.keywords,'kitap');
  return Response.json({searchResult:{searchRefinements:{browseNode:{bins:[
    {id:'100',displayName:'Deneme'},{id:'bad',displayName:'bad'}]}}}});
};
try{
  assert.deepEqual(await refinements('basili-kitap-alirken',{}),[]);
  assert.deepEqual(await refinements('ikinci-el-iphone-alirken',fake),[]);
  assert.deepEqual(await refinements('foo',fake),[]);
  assert.equal(calls,0);
  for(let i=0;i<2;i++)assert.deepEqual(await refinements('basili-kitap-alirken',fake),[{id:'100',label:'Deneme'}]);
  assert.equal(calls,2);
  console.log('Creators API mock OK');
}finally{globalThis.fetch=original}
