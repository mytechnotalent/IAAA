const {test}=require("node:test");
const assert=require("node:assert/strict");
const {addBookmark}=require("./bookmarks");
test("adds bookmark",()=>{assert.equal(addBookmark([], "u","t").length,1);});
