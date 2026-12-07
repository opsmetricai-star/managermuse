import { Legal } from "@/components/site/legal";
export const metadata = { title: "Security" };
export default function Page() {
  return <Legal title="Information security at ManagerMuse" intro="This page describes controls that exist in the application today and, just as plainly, what has not been done." sections={[
    ["Compliance and certification", ["ManagerMuse does not currently hold ISO 27001, SOC 2 or other certifications. Our infrastructure providers publish their own."]],
    ["Contact the security team", ["Report suspected vulnerabilities to the company contact shown on your invoice. Please do not include other people’s data."]],
    ["Data privacy", ["See the privacy policy and the AI data privacy page for processing and subprocessors."]],
    ["Application security", ["Controls built into the product:"], [["Authentication", "Handled by Supabase Auth with email and password, email confirmation and password recovery."], ["Customer data separation", "PostgreSQL row level security limits every query to the signed-in user’s workspaces. Feedback is limited to its author."], ["Secure development", "Inputs are validated on the server and security policies are covered by automated tests."], ["Secrets", "AI, database service and payment secrets are used only on the server."], ["Payments", "Plans change only on a signature-verified Stripe webhook."], ["File storage", "Transcripts are kept in a private bucket and downloaded through short-lived links."]]],
    ["Infrastructure", ["Encryption, availability, backups, physical access and network protection depend on the hosting and database plans you choose. Confirm them before storing sensitive data."]],
    ["Current scope", ["ManagerMuse does not currently provide independent penetration test reports, single sign-on or audit log export."]],
    ["Corporate security", ["Device, training, access review and vendor management policies should be documented by the operating company before launch."]],
  ]} />;
}
