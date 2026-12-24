function aplicarDesconto(subtotal, codigo) {
  const taxa = codigo === 'DEMO10' ? 0.10 : 0;
  return Number((subtotal * (1 - taxa)).toFixed(2));
}
module.exports = { aplicarDesconto };
