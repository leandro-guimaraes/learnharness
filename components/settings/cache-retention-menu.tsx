"use client";

import type { CacheRetention } from "@earendil-works/pi-ai";

const OPTIONS = [
	{ value: undefined, compact: "default", label: "Padrão do Pi", description: "Deixa a opção sem definir. Aplica o comportamento normal do Pi e as configurações do ambiente." },
	{ value: "none", compact: "não solicitado", label: "Não solicitar cache", description: "Envia a preferência nativa none do Pi. Os provedores ainda podem usar cache automaticamente." },
	{ value: "short", compact: "short", label: "Retenção curta", description: "Envia a preferência nativa short do Pi. A duração depende do provedor e do modelo." },
	{ value: "long", compact: "long", label: "Retenção longa", description: "Envia a preferência nativa long do Pi. Os custos de gravação no cache podem ser maiores." },
] as const;

export function cacheRetentionLabel(value: CacheRetention | undefined): string {
	return `Cache: ${OPTIONS.find((option) => option.value === value)!.compact}`;
}

export function CacheRetentionMenu({ value, onPick }: {
	value: CacheRetention | undefined;
	onPick: (value: CacheRetention | undefined) => void;
}) {
	return <>
		<div className="border-b border-border px-2 pb-2">
			<p className="text-card-foreground">Retenção do cache</p>
			<p className="mt-1 text-muted-foreground">Controla a preferência de retenção de cache enviada ao Pi. O suporte e a duração dependem do provedor e do modelo. Isso não garante o uso do cache.</p>
		</div>
		{OPTIONS.map((option) => <button
			key={option.value ?? "default"}
			type="button"
			data-testid={`cache-retention-option-${option.value ?? "default"}`}
			aria-pressed={value === option.value}
			onClick={() => onPick(option.value)}
			className={`rounded-lg px-2 py-2 text-left transition-colors hover:bg-muted ${value === option.value ? "bg-muted/60" : ""}`}
		>
			<span className="flex justify-between gap-2 text-card-foreground"><span>{option.label}</span>{value === option.value && <span aria-hidden>✓</span>}</span>
			<span className="mt-1 block text-muted-foreground">{option.description}</span>
		</button>)}
	</>;
}
