import { Pills } from "@/components/Medicine";
import { Button } from "@/components/ui";

export default function NotFound() {
  return <section className="plain plain-lost"><Pills items={[{ x: 70, y: 30, size: 150, turn: -24, a: "gold", b: "green", drift: 0.05, from: "200px, 0" }, { x: 84, y: 60, size: 120, turn: 30, a: "brown", drift: -0.05, from: "0, 200px" }]} /><div className="wrap"><h1>This page is out of stock</h1><p className="plain-lead">The address may have changed. Try the home page, or call us and we will help.</p><div className="row"><Button href="/">Go to the home page</Button><Button href="/contact" tone="line" icon="phone">Contact us</Button></div></div></section>;
}
