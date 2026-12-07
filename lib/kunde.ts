/** Firmenname aus dem persönlichen Link (?kunde=Schulze-Catering) – nur sichere Zeichen, max. 60. */
export function kundeAusLink(raw: unknown): string | null {
 if (typeof raw !== 'string') return null;
 const name = raw.replace(/[-_+]+/g, ' ').replace(/[^\p{L}\p{N} &.'’]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 60);
 return name.length >= 2 ? name : null;
}
