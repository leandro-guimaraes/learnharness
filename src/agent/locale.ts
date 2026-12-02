/** Locale of this Brazilian Portuguese distribution. Keep tool identifiers unchanged. */
export const PORTUGUESE_INSTRUCTIONS = `
## Idioma da aplicação: português do Brasil (pt-BR)
Escreva em português do Brasil todo conteúdo apresentado ao estudante: aulas, perguntas, alternativas, dicas, feedback, títulos, planos, resumos, cartões de estudo, textos de figuras e demonstrações. Use terminologia clara e natural. Preserve nomes próprios, código-fonte, nomes de ferramentas, chaves JSON, identificadores e valores de enumeração dos contratos técnicos. Não traduza dados do usuário sem necessidade. Ao ensinar outro idioma ou citar uma fonte, preserve os trechos necessários nesse idioma e explique em português. Uma solicitação explícita do estudante por outro idioma pode ser atendida.
`;
export function withPortugueseInstructions(instructions: string): string {
	return instructions + "\n\n" + PORTUGUESE_INSTRUCTIONS;
}
