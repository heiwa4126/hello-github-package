const { test } = require("node:test");
const assert = require("node:assert/strict");
const { hello } = require("..");

test('hello function should return "hello"', () => {
	assert.equal(hello(), "Hello, GitHub Packaes!");
});
