import PageShell from "@/components/ide/PageShell";
import AboutMeContent from "@/components/about/AboutMeContent";

export const metadata = {
  title: "Yash Gandhi — About Me",
};

export default function AboutMePage() {
  return (
    <PageShell>
      <AboutMeContent />
    </PageShell>
  );
}
