const test = require("node:test");
const assert = require("node:assert/strict");
const { available } = require("./index");
test("case 1", () => assert.equal(available(10, 3), 7));
test("case 2", () => assert.equal(available(2, 5), 0));
test("case 3", () => assert.equal(available(8, 0), 8));
