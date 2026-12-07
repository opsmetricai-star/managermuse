import Link from "next/link";
import { deleteRow } from "@/app/actions";
import { Submit } from "./ui";

export const Title = ({ children, sub }: { children: React.ReactNode; sub?: string }) => <div className="mb-6"><h1 className="!text-[32px]">{children}</h1>{sub && <p className="mt-1 text-gray-600">{sub}</p>}</div>;
export const Empty = ({ children }: { children: React.ReactNode }) => <p className="card p-8 text-center text-gray-500">{children}</p>;
export function Delete({ table, id, redirect }: { table: string; id: string; redirect?: string }) {
  return <form action={deleteRow}><input type="hidden" name="table" value={table} /><input type="hidden" name="id" value={id} />{redirect && <input type="hidden" name="redirect" value={redirect} />}<Submit className="text-sm text-red-700 hover:underline" confirm="Delete this permanently?">Delete</Submit></form>;
}
export type DocRow = { id: string; kind: string; title: string; score: number; issues: number; status: string; updated_at: string };
const LABEL: Record<string, string> = { job_post: "Job post", feedback: "Feedback", email: "Outreach email" };
export const DOC_COLS = "id,kind,title,score,issues,status,updated_at";
export function DocTable({ docs }: { docs: DocRow[] }) {
  if (!docs.length) return <Empty>No documents yet.</Empty>;
  return (
    <div className="card overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="border-b text-xs uppercase text-gray-500"><tr><th className="p-3">Title</th><th>Type</th><th>Score</th><th>Flags</th><th>Status</th><th>Updated</th><th /></tr></thead>
      <tbody>{docs.map((d) => <tr key={d.id} className="border-b last:border-0"><td className="p-3 font-bold"><Link className="hover:text-magenta" href={`/app/${d.kind === "feedback" ? "feedback" : "job-posts"}/${d.id}`}>{d.title}</Link></td><td>{LABEL[d.kind]}</td><td>{d.score}</td><td>{d.issues}</td><td className="capitalize">{d.status}</td><td>{new Date(d.updated_at).toLocaleDateString("en-US")}</td><td className="pr-3"><Delete table="documents" id={d.id} /></td></tr>)}</tbody></table></div>
  );
}
