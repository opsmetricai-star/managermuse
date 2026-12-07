import Link from "next/link";
import { notFound } from "next/navigation";
import { session } from "@/lib/session";
import { Editor } from "./editor";

export async function DocumentPage({ id, back }: { id: string; back: string }) {
  const { sb, orgId } = await session();
  const { data: doc } = await sb.from("documents").select("id,kind,title,body,status,details,person_id").eq("id", id).eq("org_id", orgId).maybeSingle();
  if (!doc) notFound();
  const rules = (await sb.from("brand_rules").select("phrase,replacement,note").eq("org_id", orgId)).data || [];
  const p = doc.person_id ? (await sb.from("people").select("first_name,last_name,pronouns,job_title").eq("id", doc.person_id).maybeSingle()).data : null;
  return (<><Link href={back} className="tlink mb-4 inline-block text-sm">← Back</Link><Editor key={doc.id} doc={doc} rules={rules} person={p ? `${p.first_name} ${p.last_name} (${p.pronouns})${p.job_title ? `, ${p.job_title}` : ""}` : undefined} /></>);
}
