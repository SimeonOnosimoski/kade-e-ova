import type { ReactNode } from "react";

export interface PhotoAuditEntry {
  index: number;
  id: string;
  nameMk: string;
  nameEn: string;
  day: number;
  difficulty: "Лесна" | "Средна" | "Тешка";
  lat: number;
  lng: number;
  author: string;
  license: string;
  /** Absent for the author's own photos (no Commons page). */
  sourceUrl?: string;
  imageUrl: string;
  exists: boolean;
  width: number | null;
  height: number | null;
  kb: number | null;
}

const FORMER_PLACEHOLDERS = new Set([
  "sv-bogorodica-perivlepta",
  "kokino",
  "makedonium",
  "vevchani",
  "golem-grad",
  "debarsko-ezero",
]);

const LOW_WIDTH = 1000;

function Badge({
  children,
  tone,
}: {
  children: ReactNode;
  tone: "orange" | "accent" | "muted";
}) {
  const styles = {
    orange: "bg-orange-500/15 text-orange-300 ring-orange-500/40",
    accent: "bg-accent/15 text-accent ring-accent/40",
    muted: "bg-surface2 text-fg-muted ring-border",
  }[tone];
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${styles}`}>
      {children}
    </span>
  );
}

export default function PhotosView({ entries }: { entries: PhotoAuditEntry[] }) {
  const lowRes = entries.filter((e) => e.width !== null && e.width < LOW_WIDTH);
  const former = entries.filter((e) => FORMER_PLACEHOLDERS.has(e.id));

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-8">
        <p className="text-xs font-medium uppercase tracking-widest text-fg-muted">
          DEV · САМО ЛОКАЛНО
        </p>
        <h1 className="mt-1 text-2xl font-bold">Фотографии и локации</h1>

        <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-fg-muted">Вкупно локации</p>
            <p className="mt-1 text-xl font-semibold">{entries.length}</p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-fg-muted">Под {LOW_WIDTH}px ширина</p>
            <p className="mt-1 text-xl font-semibold text-orange-300">{lowRes.length}</p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-fg-muted">Поранешни placeholders</p>
            <p className="mt-1 text-xl font-semibold text-accent">{former.length}</p>
          </div>
        </div>

        <section className="mt-4 rounded-xl border border-border bg-surface p-4 text-sm">
          <h2 className="font-semibold">Упатство (накратко)</h2>
          <div className="mt-2 grid gap-4 md:grid-cols-2">
            <div>
              <p className="font-medium text-accent">Замена на постоечка слика</p>
              <ol className="mt-1 list-decimal space-y-1 pl-5 text-fg-muted">
                <li>Најди го ID-то во картичката подолу.</li>
                <li>Прекопирај новата слика врз <code>public/challenges/&lt;id&gt;.jpg</code>.</li>
                <li>
                  Во <code>src/data/challenges.ts</code> ажурирај <code>author</code>,{" "}
                  <code>license</code> и <code>sourceUrl</code>.
                </li>
                <li>
                  Пушти <code>npm run verify:photos</code>, <code>npm run catalog:gen</code> и{" "}
                  <code>npm run test:logic</code>.
                </li>
              </ol>
            </div>
            <div>
              <p className="font-medium text-accent">Додавање нов ден (3 локации)</p>
              <ol className="mt-1 list-decimal space-y-1 pl-5 text-fg-muted">
                <li>Додај 3 слики во <code>public/challenges/</code>.</li>
                <li>
                  На крајот од <code>CHALLENGES</code> во <code>src/data/challenges.ts</code> додај
                  3 записи (лесна → средна → тешка).
                </li>
                <li>
                  Пушти ги истите проверки, потоа <code>npm run supabase:sync</code> и{" "}
                  <code>git push origin main</code>.
                </li>
              </ol>
            </div>
          </div>
          <p className="mt-3 text-xs text-fg-muted">
            Целосно упатство: <code>content/ADDING-CHALLENGES.md</code> · Каталог:{" "}
            <code>content/PHOTO-CATALOG.md</code>
          </p>
        </section>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {entries.map((e) => {
          const isLow = e.width !== null && e.width < LOW_WIDTH;
          const isFormer = FORMER_PLACEHOLDERS.has(e.id);
          return (
            <article
              key={e.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface"
            >
              {e.exists ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={e.imageUrl}
                  alt={e.nameMk}
                  loading="lazy"
                  width={640}
                  height={400}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/10] w-full items-center justify-center bg-surface2 text-sm text-red-400">
                  Нема локална датотека
                </div>
              )}

              <div className="flex flex-1 flex-col gap-2 p-4 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-surface2 px-1.5 py-0.5 font-mono text-[11px] text-fg-muted">
                    {e.id}
                  </span>
                  <span className="text-xs text-fg-muted">Ден {e.day}</span>
                  <span className="text-xs text-accent">{e.difficulty}</span>
                </div>

                <p className="font-semibold">{e.nameMk}</p>
                <p className="-mt-1 text-xs text-fg-muted">{e.nameEn}</p>

                <p className="text-xs text-fg-muted">
                  {e.width !== null && e.height !== null
                    ? `${e.width}×${e.height} px`
                    : "димензии: ?"}{" "}
                  · {e.kb !== null ? `${e.kb} KB` : "?"}
                </p>

                <p className="font-mono text-[11px] text-fg-muted">
                  {e.lat}, {e.lng}
                </p>

                <div className="mt-auto space-y-0.5 border-t border-border pt-2 text-[11px] text-fg-muted">
                  <p>📷 {e.author}</p>
                  <p>© {e.license}</p>
                  {e.sourceUrl ? (
                    <a
                      href={e.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block break-all text-accent underline underline-offset-2"
                    >
                      {e.sourceUrl}
                    </a>
                  ) : (
                    <p>Авторска фотографија — без Commons страница</p>
                  )}
                </div>

                {(isLow || isFormer) && (
                  <div className="flex flex-wrap gap-2">
                    {isLow && <Badge tone="orange">Ниска резолуција</Badge>}
                    {isFormer && <Badge tone="accent">Провери атрибуција</Badge>}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
