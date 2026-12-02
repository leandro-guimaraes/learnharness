# Estado desta entrega

Este é um pacote de desenvolvimento com a tradução para português do Brasil. O instalador Windows ainda precisa ser gerado em Windows x64 e testado nesse sistema.

Verificações concluídas no ambiente Linux:

- Compilação de produção Next.js concluída.
- Verificação TypeScript concluída.
- ESLint sem erros; permanece um aviso existente em um teste sobre o elemento HTML head.
- 28 testes selecionados aprovados: idioma na solicitação real de professores, prática, agentes auxiliares e conversa paralela; ditado; apresentação de ações; processamento de imagens; navegação de cadeias.

A suíte original completa não está aprovada. Uma execução durante o desenvolvimento encontrou falhas, incluindo expectativas fixas em inglês e diferenças de seletores/menus. Algumas correções posteriores foram verificadas pelos testes selecionados e pela compilação. A suíte original ainda precisa de adaptação e uma nova execução completa antes de uma release final.

Não foram realizados login em provedores de IA, consumo de créditos ou testes do instalador Windows.

O fluxo `.github/workflows/windows-pt-br.yml` compila em Windows, faz as verificações do servidor previstas pelo projeto e disponibiliza o executável como artefato, sem publicar uma release.
