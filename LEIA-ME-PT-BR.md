# LearnHarness em português do Brasil

Adaptação da versão 0.7.0 de Amos Blomqvist, commit original `95bb9171`.
Mantém a licença AGPL-3.0 e os créditos do projeto original.

## Alterações

Interface principal, configurações, perguntas, exercícios, menus, mensagens e plugins principais traduzidos. Os agentes recebem instruções para gerar aulas, feedback, figuras, demonstrações e cartões em português brasileiro. Identificadores técnicos, código, nomes próprios e contratos das ferramentas permanecem preservados.

O ditado começa em `pt-BR`, e os idiomas podem ser alterados nas configurações. Modelos, contas e chaves de API continuam sendo configurados pelo usuário. O custo depende do provedor escolhido; o aplicativo não inclui créditos de IA. As instruções técnicas dos agentes e a documentação original permanecem disponíveis em inglês.

A versão usa dados próprios em `LearnHarness-pt-BR` no diretório de dados do usuário. Não importa automaticamente dados da instalação original. As atualizações da distribuição original ficam desabilitadas para preservar a tradução.

## Gerar o instalador no Windows

Requer Windows x64, Node.js 26 x64 e internet durante a compilação. Abra `GERAR_INSTALADOR_WINDOWS.cmd` com dois cliques. Ele prepara as dependências, compila e verifica o servidor e gera o `.exe` na pasta `dist`.

Como alternativa, execute o fluxo **Instalador Windows em português** na seção Actions de uma cópia do repositório na sua conta GitHub. Ao terminar, baixe o artefato `LearnHarness-pt-BR-Windows-x64` e extraia o `.exe`.

A compilação precisa acontecer no Windows: o servidor inclui dependências nativas específicas do sistema. Este pacote de código-fonte não é o instalador. O instalador gerado não possui assinatura digital.

## Desenvolvimento

```sh
npm ci
npm run plugins:setup
npm run typecheck
npm run dev
```

Os custos estimados seguem em USD. A tradução não converte preços ou acrescenta serviços externos.
