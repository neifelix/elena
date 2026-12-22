# Ambiente de desenvolvimento e testes

Este ambiente é um piloto isolado na branch `setup/github-dev-environment`.

## O que foi preparado

- GitHub Actions para executar testes Python em uma máquina Ubuntu hospedada pelo GitHub.
- Testes automatizados básicos com a biblioteca padrão do Python.
- Execução automática em push nesta branch e em pull requests destinados à branch main.
- Permissões mínimas de leitura do conteúdo do repositório para o workflow.

## Como verificar

1. Abra a aba **Actions** do repositório.
2. Procure o workflow **Testes básicos**.
3. Abra a execução correspondente ao push desta branch.
4. Confira se o job **testes-python** terminou com sucesso.

## Limites deste piloto

Este workflow comprova execução de testes automatizados no GitHub Actions. Ele não cria um terminal interativo persistente nem configura Codespaces. A disponibilidade e a franquia de minutos do Actions dependem das condições da conta e do repositório.

Nenhum segredo, token ou credencial deve ser colocado nos arquivos do projeto.
