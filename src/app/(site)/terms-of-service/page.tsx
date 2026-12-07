import { Legal } from "@/components/site/legal";
export const metadata = { title: "Terms of service" };
export default function Page() {
  return <Legal title="Terms of service" intro="These terms govern your use of ManagerMuse. By creating an account you agree to them." sections={[
    ["The service", ["ManagerMuse provides writing, interview and feedback tools, including optional AI features. Features may change as the product develops."]],
    ["Accounts and workspaces", ["Provide accurate information, protect your password and tell us about unauthorized use. Workspace admins control membership."]],
    ["Acceptable use", ["Do not break the law, discriminate against people, upload content you have no right to use, probe the service for weaknesses without permission or resell it without agreement."]],
    ["Your content", ["You keep ownership of what you add. You grant us the permission needed to store and process it to run the service, including sending selected text to our AI provider when you request an AI action."]],
    ["AI output and decisions", ["AI output and language checks can be wrong. They are not legal advice. You are responsible for reviewing output and for every employment decision."]],
    ["Plans and payment", ["Paid plans are billed monthly in advance through Stripe at the price shown at checkout. Usage allowances reset each billing period and do not carry over. Cancellation takes effect at the end of the paid period."]],
    ["Suspension and termination", ["We may suspend accounts that breach these terms. You may stop using the service at any time and ask for deletion."]],
    ["Disclaimers and liability", ["The service is provided as is. To the extent the law allows, our liability is limited to the fees you paid in the previous twelve months."]],
    ["Changes and contact", ["We will post changes here. Send questions to the company contact shown on your invoice."]],
  ]} />;
}
