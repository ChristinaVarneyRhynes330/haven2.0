import test from "node:test";
import assert from "node:assert/strict";
import { createBase44AccountService } from "../src/services/account-contract.js";
test("account service preserves all existing provider arguments and return values", () => {
 const calls=[];
 const auth=new Proxy({}, {get:(_,name)=>(...args)=>{calls.push([name,...args]);return name;}});
 const service=createBase44AccountService(auth);
 const cases=[["register",{"email":"test@example.test","password":"fixture"}],["verifyOtp",{"email":"test@example.test","otpCode":"123456"}],["setToken","fixture-token"],["resendOtp","test@example.test"],["resetPasswordRequest","test@example.test"],["resetPassword",{"resetToken":"fixture","newPassword":"fixture"}],["loginWithProvider","google","/tasks"]];
 for(const [method,...args] of cases)assert.equal(service[method](...args),method);
 assert.deepEqual(calls,cases);
});
