function validarEntrada(entrada) {
  const erros = [];
  if (!entrada || typeof entrada.cliente !== 'string' || !entrada.cliente.trim()) erros.push('cliente_invalido');
  if (!entrada || !Array.isArray(entrada.itens) || entrada.itens.length === 0) erros.push('itens_vazios');
  if (Array.isArray(entrada?.itens) && entrada.itens.some(i => !Number.isFinite(i.preco) || !Number.isInteger(i.quantidade) || i.preco < 0 || i.quantidade <= 0)) erros.push('item_invalido');
  return { ok: erros.length === 0, erros };
}
module.exports = { validarEntrada };
