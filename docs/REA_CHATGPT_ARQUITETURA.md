# REA + ChatGPT + GitHub: arquitetura inicial

## Objetivo

Preparar o repositório para que o ChatGPT conduza um fluxo de análise de software com a REA, use evidências para planejar uma implementação alternativa, escreva código, execute testes e apresente artefatos. O celular não será usado como máquina de análise.

## Situação real e limite da integração

- A REA (Reverse Engineer Anything) é um conjunto de ferramentas CLI/MCP para inspeção de artefatos e comportamento; ela não é, por si só, um agente de IA.
- A REA executa análise no ambiente anfitrião e devolve evidências e limites. Ela não promete recuperar o código-fonte original nem clonar integralmente qualquer aplicativo.
- Este repositório pode guardar scripts, workflows, documentação, relatórios e código desenvolvido.
- GitHub Actions fornece runners temporários. Um workflow pode instalar dependências, executar comandos e publicar artefatos de uma execução, mas não constitui um servidor MCP persistente conectado automaticamente ao ChatGPT.
- O conector GitHub permite ao ChatGPT ler e alterar conteúdo autorizado do repositório, mas não equivale a acesso interativo a um terminal ou à REA instalada.
- A ligação direta ChatGPT↔REA ainda não está pronta. Esta etapa prepara o repositório e testa o CLI em runner; não afirma ter concluído uma integração MCP.

## Fluxo alvo

1. Receber um artefato ou URL autorizado, registrar tipo, origem, objetivo e permissões.
2. Validar origem, tamanho, licença, formato e riscos. Não executar automaticamente arquivos desconhecidos.
3. Preparar o artefato em área temporária privada do runner ou ambiente de análise.
4. Selecionar ferramentas REA por tipo: web/JavaScript, Electron, Android/APK, .NET, nativo, firmware, captura de execução/rede etc. A cobertura e dependências variam por alvo.
5. Executar análise estática/observacional; coletar resultados estruturados, evidências, hashes e limitações.
6. ChatGPT interpretar as evidências, distinguir fatos de hipóteses e propor arquitetura/funcionalidade.
7. Implementar uma alternativa própria em branch isolada, sem copiar código proprietário ou segredos.
8. Executar testes, build e validações; registrar o que foi realmente testado.
9. Entregar relatório, fontes e artefatos baixáveis quando possível; aguardar revisão antes de merge/deploy.

## Tipos de análise e dependências

| Alvo | Possível abordagem | Dependências/limites |
|---|---|---|
| Web/JS | bundles, módulos, imports, análise estática | Node/REA; acesso autorizado aos arquivos |
| Electron | diretório/ASAR, estrutura e módulos | extração e ferramentas específicas |
| Android APK | inspeção/decompilação e evidências | JDK/JADX e espaço; não garante recuperar fonte original |
| .NET | inspeção de assemblies | ferramentas adequadas ao runtime/format |
| Nativo (PE/ELF/Mach-O) | símbolos, strings, funções, pseudocódigo, referências | Ghidra/Hopper/IDA ou provider suportado; diferenças de SO/licença |
| Firmware | inventário e análise de componentes | ferramentas específicas, formato e ambiente |
| Runtime/rede | captura controlada e observação | execução segura, ambiente isolado e autorização |

A matriz é um plano, não uma declaração de que cada categoria já está operacional neste runner.

## Segurança e privacidade

- Usar somente software próprio, open source com licença compatível, ou software com autorização explícita para análise.
- Não enviar APKs, executáveis, dados pessoais, credenciais, tokens ou propriedade intelectual confidencial para um repositório público.
- Não executar artefatos desconhecidos em runner compartilhado sem avaliação de risco e isolamento.
- Restringir permissões de Actions ao mínimo; não usar secrets para análise de artefatos públicos.
- Não instalar, publicar, fazer deploy ou mesclar automaticamente.
- Manter cada etapa em branch/PR; main permanece intacta.
- Limpar arquivos temporários e limitar tamanho/tempo dos jobs.
- Relatórios devem separar evidência observada, inferência, incerteza e itens não testados.

## Etapa atual

Etapa 2A: documentação da arquitetura e smoke test do pacote CLI oficial rea-agents em runner Ubuntu/Node 22. O teste não instala ferramentas nativas, não analisa app real e não cria conexão MCP persistente.

## Próximos gates de validação

- Confirmar que o workflow instalou o pacote oficial e que o comando CLI responde.
- Revisar dependências e suporte por tipo de artefato.
- Só então projetar uma análise de teste com artefato público e autorizado.
- Antes de qualquer integração que exija credenciais, servidor persistente, upload de software privado ou permissões adicionais, explicar e obter decisão específica.
