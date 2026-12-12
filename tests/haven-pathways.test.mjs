import test from "node:test";
import assert from "node:assert/strict";
import { CAPACITIES, PATHWAYS, DEPARTMENTS, getPathway, buildPathwayTask } from "../src/components/haven/pathways.js";
import { PROGRAM_DAYS } from "../src/lib/program.js";
import { LESSONS } from "../src/lib/lessons.js";
test("all pathways resolve to real curriculum entries and valid capacity-based actions",()=>{
for(const p of PATHWAYS){assert.ok(PROGRAM_DAYS.some(d=>d.n===p.day));assert.ok(LESSONS.some(l=>l.id===p.lesson));for(const c of CAPACITIES){const suggestion=getPathway(p.id,c.id);assert.ok(suggestion.action.minutes>0);assert.equal(suggestion.action.energy,c.energy);assert.ok(suggestion.action.title);}}
});
test("no implicit path or capacity and no task generated without consent",()=>{assert.equal(getPathway("money",null),null);assert.equal(getPathway(null,"gentle"),null);assert.throws(()=>buildPathwayTask(null));});
test("action payload matches existing task contract without owner override or deadline",()=>{const task=buildPathwayTask(getPathway("money","gentle"));assert.equal(task.status,"open");assert.equal(task.source,"manual");assert.equal(task.energy,"very_low");assert.equal(task.due_date,undefined);assert.equal(task.created_by_id,undefined);assert.deepEqual(task.tags,["haven-pathway","money"]);});
test("eight departments have working entry points or guided pathways",()=>{assert.equal(DEPARTMENTS.length,8);for(const d of DEPARTMENTS){assert.ok(d.to||PATHWAYS.some(p=>p.id===d.pathway));}});
