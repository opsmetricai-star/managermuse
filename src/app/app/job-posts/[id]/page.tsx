import { DocumentPage } from "@/components/app/document-page";
export const metadata = { title: "Editor" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) { return <DocumentPage id={(await params).id} back="/app/job-posts" />; }
