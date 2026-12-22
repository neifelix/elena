# Ambiente de desenvolvimento supervisionado

Este repositório está sendo usado como piloto para um fluxo de desenvolvimento com automação e aprovação humana.

## Como trabalhamos

1. O objetivo é descrito em uma tarefa ou conversa.
2. As alterações são preparadas em uma branch de trabalho, nunca diretamente em `main`.
3. O GitHub Actions executa verificações automáticas.
4. As alterações são apresentadas em um Pull Request.
5. O responsável revisa e decide se aprova o merge.

## O que está configurado

- GitHub Actions: valida versões de Python e Node.js e executa os testes Python.
- Codespaces: configuração de ambiente em `.devcontainer/devcontainer.json` com Python 3.12 e Node.js 22.
- Testes iniciais em `tests/`.
- Instruções para agentes de programação em `AGENTS.md`.
- Modelos de Pull Request e de tarefas.
- Dependabot para atualizar GitHub Actions semanalmente.

## O que ainda depende do usuário

- Criar/abrir um Codespace na interface do GitHub, se a funcionalidade estiver disponível na conta.
- Revisar e aprovar Pull Requests.
- Configurar proteção de branch nas configurações do GitHub, caso queira exigir aprovação e checks antes do merge. Essa configuração administrativa não é aplicada por este fluxo de arquivos.

## Limites reais

GitHub Actions executa tarefas automatizadas em máquinas temporárias. Codespaces oferece um ambiente interativo, mas precisa ser iniciado na conta. A configuração do repositório não concede ao ChatGPT acesso automático ao terminal do Codespace nem cria um agente autônomo persistente.

O ChatGPT pode editar arquivos e consultar resultados do GitHub quando as ferramentas conectadas estiverem disponíveis. A execução de tarefas fora dessas ferramentas ou dentro de um Codespace não deve ser presumida.

## Comandos de validação

```bash
python --version
node --version
npm --version
python -m unittest discover -s tests -v
```

Não coloque senhas, tokens, chaves privadas ou dados pessoais nos arquivos, issues ou logs.
