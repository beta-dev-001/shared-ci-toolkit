const test = require("node:test");
const assert = require("node:assert/strict");
const { total } = require("./index");
test("case 1", () => assert.equal(total([]), 0));
test("case 2", () => assert.equal(total([120, 80]), 200));
test("case 3", () => assert.equal(total([0, 15]), 15));
