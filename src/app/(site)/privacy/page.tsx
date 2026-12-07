import { Legal } from "@/components/site/legal";
export const metadata = { title: "Privacy policy" };
export default function Page() {
  return <Legal title="ManagerMuse privacy policy" intro="This policy explains what personal information ManagerMuse handles and the choices you have." sections={[
    ["Updates to this policy", ["We may revise this policy and will post the new version here."]],
    ["Information we collect", ["We collect only what the service needs."], [["Provided by you", "Name, email, company, documents, notes, transcripts, ratings, people records and messages you send us."], ["Collected automatically", "Session cookies needed to keep you signed in, usage records for AI actions and technical logs kept by our hosting providers."], ["From third parties", "Payment status, amount and customer identifiers from Stripe. We do not receive card numbers."]]],
    ["How we use information", ["We use it for these purposes."], [["Providing the service", "Authentication, storage, language checks, requested AI actions and billing."], ["Improving and protecting it", "Fixing faults, preventing abuse and planning features."], ["Communicating", "Replying to requests and sending essential account messages."]]],
    ["How we share information", ["We do not sell personal information."], [["Service providers", "Supabase (database, sign-in, storage), Google (AI processing), Stripe (payments) and our hosting provider."], ["Legal and safety", "Where required by law or to protect people."], ["Business changes", "As part of a merger or sale, subject to this policy."]]],
    ["Your choices and rights", ["Depending on where you live, you may access, correct, export or delete your information, or object to some processing. Send a request to the company contact shown on your invoice. If your employer controls the workspace, we may refer you to them."]],
    ["International transfers", ["Providers may process data in other countries. Appropriate safeguards should be confirmed for your region."]],
    ["Retention", ["We keep content until you delete it or close your account, and keep limited records where the law requires."]],
    ["People you write about", ["If you add information about colleagues or candidates, you are responsible for having a lawful basis and for giving any required notice."]],
  ]} />;
}
