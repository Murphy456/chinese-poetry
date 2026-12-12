import assert from 'node:assert/strict';
import test from 'node:test';
import {previewBackup} from '../site/src/lib/backup.js';
test('merge protects local snapshots and rejects unsupported or unsafe imports',()=>{
 const old={key:'name:uid:清泉',label:'清泉',context:'快照'},other={key:'line:x:明月',label:'明月',context:'原句'};
 const data=JSON.stringify({version:1,items:[old,{...old,context:'冲突'},other,{...other,source:'javascript:void(0)'}]});
 const plan=previewBackup(data,[old]);
 assert.deepEqual(plan.next,[old,other]);assert.equal(plan.conflicts,1);assert.equal(plan.invalid,1);assert.equal(plan.same,1);
 assert.throws(()=>previewBackup('{"version":2}',[]));
 assert.equal(previewBackup(data,Array(200).fill(old)).over,1);
});
