'use strict';
const assert = require('assert');
const { slugify, wordCount } = require('../src');

assert.strictEqual(slugify('Hello World'), 'hello-world');
assert.strictEqual(slugify('  A -- B  '), 'a-b');
assert.strictEqual(wordCount(''), 0);
assert.strictEqual(wordCount('one two  three'), 3);
console.log('all tests passed');
require('./titles.test.js');
