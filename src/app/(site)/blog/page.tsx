import { Categories } from "@/components/site/cards";
import { BlogIndex } from "@/components/site/blog-index";
export const metadata = { title: "Blog" };
export default function Page() { return (<><BlogIndex /><Categories more /></>); }
