const test=require('node:test');
const assert=require('node:assert/strict');
const {pages,csvRows,toCSV,transform}=require('../core');
test('page order and ranges',()=>{
  assert.deepEqual(pages('3，1-2',3),[2,0,1]);
  for(const s of ['0','2-1','4','1,','a']) assert.throws(()=>pages(s,3));
});
test('CSV quotes, comma, line breaks and leading zeros',()=>{
  const table=[['001','a,b'],['"x"','中\ny'],['','']];
  assert.deepEqual(csvRows(toCSV(JSON.stringify(table))),table);
  for(const s of ['"a','x"','a,b\nc']) assert.throws(()=>csvRows(s));
});
test('Unicode round trips',()=>{
  for(const id of ['url','base64']){
    const s=' +/你好🧰';
    assert.equal(transform(id,transform(id,s),true),s);
  }
});
test('JSON validation',()=>{
  assert.throws(()=>transform('json','{'));
  assert.equal(transform('json','[ 1 ]',true),'[1]');
});
test('set comparison and deduplication',()=>{
  assert.equal(transform('diff','a\nb',false,'b\nc'),'- a\n+ c');
  assert.equal(transform('unique',' z\na\nz',true),'z\na');
});
test('Unix epoch',()=>{
  assert.equal(transform('time','1970-01-01T00:00:00Z',true),'0');
  assert.throws(()=>transform('time','abc'));
});
