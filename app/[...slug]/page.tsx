import { paths, nav, services } from "../../content/data";
import { Page } from "../../content/site";
const urls = [...paths, ...services.map((s) => "/hizmetler/" + s[0])];
export const dynamicParams = false;
export function generateStaticParams() {
  return urls.slice(1).map((x) => ({ slug: x.slice(1).split("/") }));
}
type Props = { params: Promise<{ slug: string[] }> };
async function index(p: Props) {
  return urls.indexOf("/" + (await p.params).slug.join("/"));
}
export async function generateMetadata(p: Props) {
  const i = await index(p);
  return { title: nav[i] ?? services[i - 7][1] };
}
export default async function Inner(p: Props) {
  return <Page i={await index(p)} />;
}
