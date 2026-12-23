// Demo app authored for REA static-analysis validation; no network or secrets.
function calcularTotal(preco, quantidade) {
  const subtotal = preco * quantidade;
  const desconto = subtotal >= 100 ? subtotal * 0.1 : 0;
  return subtotal - desconto;
}
function formatarPedido(nome, preco, quantidade) {
  return { cliente: nome, total: calcularTotal(preco, quantidade), status: 'simulado' };
}
module.exports = { calcularTotal, formatarPedido };
