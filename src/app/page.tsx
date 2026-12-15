import { Button } from "@/components/ui";
export default function Home() {
  return (
    <main className="wrap flex min-h-dvh flex-col justify-center gap-6">
      <h1 className="t-h1">Homepage is next.</h1>
      <p className="t-body">The design system is in place. Sections get built on top of it one at a time.</p>
      <div><Button href="/design" variant="line">Open the design system</Button></div>
    </main>
  );
}
