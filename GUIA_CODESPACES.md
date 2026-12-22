# Como abrir o ambiente de desenvolvimento

Este repositório contém uma configuração de Dev Container em `.devcontainer/devcontainer.json`.

## Abrir pelo navegador

1. Entre em https://github.com/neifelix/elena
2. Selecione a branch `setup/github-dev-environment`.
3. Toque no botão **Code**.
4. Abra a aba **Codespaces**.
5. Selecione **Create codespace on setup/github-dev-environment**, se essa opção estiver disponível.

O GitHub construirá um ambiente com Python 3.12 e Node.js 22.

## Verificar no terminal do Codespaces

Execute:

```bash
python --version
node --version
npm --version
python -m unittest discover -s tests -v
```

## Observações

- A criação do Codespace depende de disponibilidade e da franquia da conta GitHub.
- O Codespace é um ambiente interativo hospedado pelo GitHub; o ChatGPT não ganha automaticamente controle direto do terminal apenas porque o arquivo de configuração existe.
- Não coloque senhas, tokens ou chaves privadas no repositório.
- Não faça merge desta branch na principal até revisar o Pull Request.
