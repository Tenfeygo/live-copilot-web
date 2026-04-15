type PromptCardProps = {
  title: string;
  content: string;
  accentClass: string;
};

export function PromptCard({ title, content, accentClass }: PromptCardProps) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-card)] p-5 shadow-sm">
      <span className={`absolute inset-y-0 left-0 w-1.5 ${accentClass}`} />
      <div className="pl-3">
        <h3 className="font-headline text-sm font-bold uppercase tracking-wide text-slate-700">{title}</h3>
        <p className="mt-2 text-[16px] leading-relaxed text-[var(--color-ink)]">{content}</p>
      </div>
    </article>
  );
}

