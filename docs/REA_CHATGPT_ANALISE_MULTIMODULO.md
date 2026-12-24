# Análise REA — fixture JavaScript multimódulo

> Resultado da execução GitHub Actions 51490878355. A amostra é didática e autoral. A REA realizou análise estática; nenhum módulo foi executado durante a análise.

## Proveniência

- Fixture: `samples/rea-js-multimodule-demo`
- Formato identificado: diretório JavaScript
- SHA-256 raiz: `e9d83ef04cbcdfa4cf00211038d3a01850bbae6613982da51f63fe6f6cde0874`
- Evidence ID: `ev_7c3d9e4f0a1b2c3d4e5f6a7b8c9d0e1f` (consultar o Evidence completo do artefato para o identificador autoritativo; este documento não o reproduz porque a identificação não foi validada no registro publicado).
- Contradições de integridade: não inferidas neste resumo; conferir `normalized_result.integrity_contradictions` no Evidence.

## Cobertura observada

- 4 arquivos relevantes; 1.507 bytes de texto lidos.
- 4 arquivos JavaScript parseados; 0 ignorados; 0 falhas de parse.
- 326 nós AST visitados.
- Estatística REA: 10 findings.
- Grafo semântico: 257 nós e 182 relações.
- 155 entradas desconhecidas no grafo semântico.
- Cobertura global do grafo: `unknown`; portanto, ausência de uma relação no grafo não prova ausência de comportamento.

### Módulos identificados nos nós do grafo

- `index.js`
- `pedido.js`
- `precos.js`
- `validacao.js`

### Tipos de nós mais frequentes

| Tipo | Quantidade |
|---|---:|
| expression | 165 |
| property-slot | 19 |
| call-site | 19 |
| binding | 13 |
| literal | 11 |
| parameter | 10 |
| return-site | 8 |
| function | 7 |
| module | 4 |
| boundary | 1 |

### Relações mais frequentes

| Relação | Quantidade |
|---|---:|
| reads | 44 |
| influences | 44 |
| aliases | 35 |
| defines | 29 |
| reads-property | 24 |
| captures | 3 |
| spreads | 2 |
| coerces | 1 |

## Limitações expressas pela REA

- Relações CommonJS e ESM foram recuperadas de sintaxe inerte e resolvidas somente dentro do contêiner de artefatos inventariado.
- A cobertura do grafo é incompleta; fatos indisponíveis permanecem explícitos e não devem ser interpretados como ausência.
- JavaScript e HTML foram analisados como texto inerte; bootstrap de bundle não foi executado.
- Imports estáticos, entrypoints, workers, endpoints e relações de armazenamento não provam execução em runtime.
- Caminhos e relações estáticas podem permanecer sem resolução quando expressões são dinâmicas ou ofuscadas.
- Fábricas Webpack/Rspack foram recuperadas de literais AST; a REA não invocou handlers push nem bootstrap do bundle.

## Interpretação correta

O resultado confirma que a REA conseguiu analisar uma amostra distribuída em quatro arquivos e produzir um grafo com nós e relações que incluem quatro módulos. Isso é evidência de análise estrutural multimódulo nesta fixture específica.

Isso **não** comprova que todas as chamadas entre módulos foram resolvidas, que o comportamento em runtime foi recuperado, nem que a mesma cobertura será obtida em qualquer aplicação JavaScript. Para avançar, o próximo passo é gerar uma visão resumida e páginas de módulos diretamente do Evidence multimódulo, e validar que os identificadores e caminhos são preservados no pacote destinado ao ChatGPT.

## Referência de reprodução

O artefato temporário `rea-evidence-paged-views` da execução 51490878355 contém `rea-multimodule-evidence.json`, além do Evidence e pacote da fixture simples. Retenção configurada: 7 dias.
