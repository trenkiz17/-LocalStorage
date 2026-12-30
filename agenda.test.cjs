const assert = require('node:assert/strict');
const {examples,filterContacts} = require('./script.js');
assert.equal(filterContacts(examples,'FABIO',false)[0].name,'Fábio Dias');
assert.equal(filterContacts(examples,'',true).length,2);
assert.equal(filterContacts(examples,'ana',true).length,0);
assert.equal(filterContacts(examples,'@example.com',false).length,6);
assert.equal(filterContacts([], '', false).length,0);

assert.deepEqual(filterContacts(examples,'',false,'Pessoal',true).map(c=>c.name),['Fábio Dias','Clara Luz']);
assert.deepEqual(filterContacts(examples,'',true,'Trabalho').map(c=>c.name),['Bruno Sá']);
assert.equal(examples[0].name,'Ana Lima');
