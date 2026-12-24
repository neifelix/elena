const { criarPedido } = require('./pedido');
const { aplicarDesconto } = require('./precos');
const { validarEntrada } = require('./validacao');

function processarCompra(entrada) {
  const validacao = validarEntrada(entrada);
  if (!validacao.ok) return { ok: false, erros: validacao.erros };
  const pedido = criarPedido(entrada.cliente, entrada.itens);
  const total = aplicarDesconto(pedido.subtotal, entrada.codigo);
  return { ok: true, pedido: { ...pedido, total, status: 'simulado' } };
}
module.exports = { processarCompra };
