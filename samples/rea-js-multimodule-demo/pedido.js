function criarPedido(cliente, itens) {
  const subtotal = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
  return { cliente, itens: itens.map(item => ({ ...item })), subtotal };
}
module.exports = { criarPedido };
