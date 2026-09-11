import PageShell from "@/components/ide/PageShell";
import Hero3DRing from "@/components/Hero3DRing";

export const metadata = {
  title: "Yash Gandhi — About",
};

export default function AboutPage() {
  return (
    <PageShell backHref="/browse">
      <Hero3DRing />
    </PageShell>
  );
}
