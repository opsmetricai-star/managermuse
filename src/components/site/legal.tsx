export type Section = [heading: string, paragraphs: string[], subs?: [string, string][]];
export function Legal({ title, intro, sections }: { title: string; intro: string; sections: Section[] }) {
  return (
    <article className="narrow prose-doc !max-w-[820px] py-14">
      <h1 className="mb-5">{title}</h1>
      <p>{intro}</p>
      {sections.map(([h, ps, subs]) => <section key={h}><h2>{h}</h2>{ps.map((p) => <p key={p}>{p}</p>)}{subs?.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</section>)}
    </article>
  );
}
