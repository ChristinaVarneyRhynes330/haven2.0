import test from "node:test";
import assert from "node:assert/strict";
import {wrapRoom,roomPosition,environmentForPath,gestureIntent,finishSwipe,entryRoute} from "../src/components/haven/spatial-navigation.js";
test("center, previous and next are distinct in every environment",()=>{for(let active=0;active<3;active++){assert.equal(roomPosition(active,active),0);assert.equal(roomPosition(wrapRoom(active-1),active),-1);assert.equal(roomPosition(wrapRoom(active+1),active),1);}});
test("swiping wraps between environments",()=>{assert.equal(finishSwipe(2,-140,800),0);assert.equal(finishSwipe(0,140,800),2);});
test("small and cancelled gestures do not navigate",()=>{assert.equal(finishSwipe(1,30,800),1);assert.equal(finishSwipe(1,-150,800,true),1);});
test("vertical scroll is not horizontal navigation",()=>{assert.equal(gestureIntent(5,30),"vertical");assert.equal(gestureIntent(30,5),"horizontal");assert.equal(gestureIntent(5,4),"pending");assert.equal(gestureIntent(15,14),"pending");});
test("existing learning and project routes map to an environment",()=>{assert.equal(environmentForPath("/learn/example"),0);assert.equal(environmentForPath("/projects"),2);assert.equal(environmentForPath("/"),1);});

test("re-entering the current environment preserves the mounted workspace",()=>{assert.equal(entryRoute("/projects",2),"/projects");assert.equal(entryRoute("/financial-lab",1),"/financial-lab");assert.equal(entryRoute("/research",0),"/research");assert.equal(entryRoute("/projects",0),"/academy");assert.equal(entryRoute("/",2),"/execution");});
