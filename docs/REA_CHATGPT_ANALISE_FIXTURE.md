# Análise do pacote REA — fixture JavaScript

> Esta análise cobre somente a amostra de demonstração própria `samples/rea-js-demo/index.js`. Não é análise de um APK, programa comercial ou aplicativo do usuário. O REA fez análise estática; não executou o programa.

## Proveniência e integridade

- Pacote REA: `elena.rea-chatgpt-brief.v1`
- Amostra: `rea-js-demo` (diretório)
- SHA-256 da amostra: `ab575fd106ae36900824f3892ab6b626fd2ece91c472da5054607114ed5458e4`
- Evidence ID: `ev_799bcc8adc8f4f5108bbdc2b36e11b6877ccb7276365fb12db2dc82b9ecc3d4f`
- REA JavaScript application analyzer v1
- Contradições de integridade informadas: 0

## Fatos observados no código-fonte da fixture

O arquivo `index.js` contém duas funções e exporta ambas por `module.exports`.

### `calcularTotal(preco, quantidade)`

1. Calcula `subtotal = preco * quantidade`.
2. Se `subtotal >= 100`, aplica desconto de 10% sobre subtotal; caso contrário, desconto zero.
3. Retorna `subtotal - desconto`.

### `formatarPedido(nome, preco, quantidade)`

1. Retorna um objeto com `cliente: nome`.
2. Define `total` chamando `calcularTotal(preco, quantidade)`.
3. Define `status: 'simulado'`.

## Evidências REA

- 1 arquivo relevante, 446 bytes de texto lidos, 1 arquivo JavaScript parseado.
- 60 nós AST visitados; 1 finding; zero falhas de parse.
- Grafo semântico reportado: 48 nós e 48 relações.
- 4 relações call-flow e 43 data-flow; 10 valores desconhecidos na família data-flow e 1 unknown de object-flow no resumo.
- Módulo e asset listados como `index.js`, com IDs distintos no pacote.
- O relatório marca a cobertura semântica geral como `unknown`, apesar da sintaxe/exame da fonte estar completo. Isso significa que o resumo automático não deve ser tratado como prova completa do comportamento. A inspeção direta do pequeno arquivo da fixture permite descrever as operações acima; essa descrição é baseada no código da amostra, não em extrapolação do grafo.

## Especificação funcional alternativa mínima

A implementação alternativa deve oferecer duas funções exportadas:

- `calcularTotal(preco, quantidade)`: multiplicar preço por quantidade; aplicar 10% de desconto quando subtotal for maior ou igual a 100; retornar subtotal menos desconto.
- `formatarPedido(nome, preco, quantidade)`: retornar objeto `{ cliente, total, status }`, com total calculado pela primeira função e status literal `simulado`.

### Casos de teste propostos

| Preço | Quantidade | Subtotal | Desconto esperado | Total esperado |
|---:|---:|---:|---:|---:|
| 10 | 2 | 20 | 0 | 20 |
| 50 | 2 | 100 | 10 | 90 |
| 25 | 4 | 100 | 10 | 90 |
| 120 | 1 | 120 | 12 | 108 |

Para `formatarPedido('Ana', 50, 2)`, verificar objeto com cliente `Ana`, total `90` e status `simulado`.

## Limites e questões ainda não definidos

- A fixture não define validação de tipo, valores negativos, strings numéricas, precisão monetária, arredondamento ou tratamento de entradas inválidas.
- Não há interface, armazenamento, rede, autenticação, banco de dados ou persistência demonstrados.
- A análise estática não prova execução em runtime nem comportamento de um aplicativo maior.
- Não afirmar clonagem, recuperação de código original ou compatibilidade com outros formatos a partir desta amostra.

## Próxima etapa técnica

Usar esta especificação como base para uma implementação alternativa independente e testes automatizados. Depois, validar o ciclo com uma amostra de maior complexidade e autorizada, sem misturar os resultados desta fixture com evidências de outro aplicativo.
