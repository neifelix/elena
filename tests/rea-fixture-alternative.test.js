const test = require('node:test');
const assert = require('node:assert/strict');

function calcularTotal(preco, quantidade) {
  const subtotal = preco * quantidade;
  const desconto = subtotal >= 100 ? subtotal * 0.1 : 0;
  return subtotal - desconto;
}

function formatarPedido(nome, preco, quantidade) {
  return { cliente: nome, total: calcularTotal(preco, quantidade), status: 'simulado' };
}

test('sem desconto abaixo do limite', () => assert.equal(calcularTotal(10, 2), 20));
test('desconto de 10% exatamente no limite de 100', () => assert.equal(calcularTotal(50, 2), 90));
test('desconto de 10% acima do limite', () => assert.equal(calcularTotal(120, 1), 108));
test('formata pedido com cliente, total e status simulado', () => {
  assert.deepEqual(formatarPedido('Ana', 50, 2), { cliente: 'Ana', total: 90, status: 'simulado' });
});
