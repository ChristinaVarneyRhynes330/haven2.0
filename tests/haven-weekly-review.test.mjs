import test from "node:test";
import assert from "node:assert/strict";
import {buildWeeklyReview,localDay} from "../src/lib/haven-weekly-review.js";
test("counts only actual dated completions within the seven local calendar days",()=>{
 const r=buildWeeklyReview({now:new Date(2026,11,14,12),done:[{id:"a",status:"done",completed_at:"2026-12-08"},{id:"b",status:"done",completed_at:"2026-12-07"},{id:"c",status:"done",updated_date:"2026-12-14"},{id:"d",status:"open",completed_at:"2026-12-14"}],lessons:[{status:"done",completed_at:"2026-12-14"}]});
 assert.equal(r.completed.length,1);assert.equal(r.days[0].done,1);assert.equal(r.missingCompletion,1);assert.equal(r.lessons,1);
});
test("backlog groups are disjoint and exclude non-open records",()=>{
 const r=buildWeeklyReview({now:new Date(2026,11,14,12),open:[{id:"a",status:"open",priority:"could",created_date:"2026-10-01",postponed_count:1},{id:"b",status:"open",priority:"future",created_date:"2026-10-01"},{id:"c",status:"open",due_date:"2026-12-14"},{id:"d",status:"archived"}]});
 assert.deepEqual(r.stalled.map(x=>x.id),["a"]);assert.deepEqual(r.drop.map(x=>x.id),["b"]);assert.equal(r.otherCount,1);
});
test("missing ratings remain null and invalid dates do not count",()=>{
 const r=buildWeeklyReview({now:new Date(2026,11,14,12),checkins:[{day_key:"2026-12-14",mood:4,energy:0},{day_key:"2026-12-14",mood:2,energy:9}]});
 assert.equal(r.days[6].mood,3);assert.equal(r.days[6].energy,null);assert.equal(r.days[0].mood,null);assert.equal(localDay("2026-02-31"),"");
});
