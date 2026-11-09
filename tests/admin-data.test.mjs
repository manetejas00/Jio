import test from 'node:test';
import assert from 'node:assert/strict';
import {enquiryFilter} from '../src/lib/server/enquiry-filter.ts';
import {csvCell} from '../src/lib/server/csv.ts';
test('search text stays in SQL parameters, including SQL syntax and wildcards',()=>{
 const search="%' OR 1=1 --";
 const result=enquiryFilter(new URLSearchParams({status:'new',q:search}));
 assert.equal(result.where," WHERE status=? AND LOCATE(?, CONCAT_WS(' ',name,email,brand,service,message)) > 0");
 assert.deepEqual(result.args,['new',search]);
 assert.ok(!result.where.includes(search));
 assert.throws(()=>enquiryFilter(new URLSearchParams({status:'deleted'})));
 assert.equal(enquiryFilter(new URLSearchParams({q:' '.repeat(5)+'a'.repeat(200)})).args[0].length,120);
 assert.deepEqual(enquiryFilter(new URLSearchParams()),{where:'',args:[]});
});
test('CSV quotes user content and neutralises spreadsheet formulas',()=>{
 for(const text of ['=1+1',' +SUM(1,2)','-2+3','@SUM(A1)','\t=1','\n=1'])assert.ok(csvCell(text).startsWith('"\''));
 assert.equal(csvCell('Hello, "JIO"'),'"Hello, ""JIO"""');
 assert.equal(csvCell('Hello\nworld'),'"Hello\nworld"');
 assert.equal(csvCell(null),'""');
 assert.equal(csvCell('Marketing goals'),'"Marketing goals"');
});
