const test = require('node:test');
const assert = require('node:assert/strict');
const { processarCompra } = require('../samples/rea-js-multimodule-demo');

test('processa compra e aplica código de desconto', () => {
  const r = processarCompra({ cliente: 'Bia', itens: [{ preco: 50, quantidade: 2 }], codigo: 'DEMO10' });
  assert.equal(r.ok, true);
  assert.equal(r.pedido.subtotal, 100);
  assert.equal(r.pedido.total, 90);
  assert.equal(r.pedido.status, 'simulado');
});
test('rejeita cliente inválido e lista vazia', () => {
  const r = processarCompra({ cliente: ' ', itens: [] });
  assert.equal(r.ok, false);
  assert.deepEqual(r.erros, ['cliente_invalido', 'itens_vazios']);
});
test('rejeita quantidade inválida', () => {
  const r = processarCompra({ cliente: 'Bia', itens: [{ preco: 10, quantidade: 0 }] });
  assert.equal(r.ok, false);
  assert.deepEqual(r.erros, ['item_invalido']);
});
test('não aplica desconto sem código reconhecido', () => {
  const r = processarCompra({ cliente: 'Bia', itens: [{ preco: 20, quantidade: 2 }], codigo: 'OUTRO' });
  assert.equal(r.pedido.total, 40);
});
