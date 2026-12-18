const {test}=require("node:test");
const assert=require("node:assert/strict");
const {add}=require("./demo");
test("add works",()=>{assert.equal(add(2,3),5);});
