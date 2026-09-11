import PageShell from "@/components/ide/PageShell";
import ExperienceContent from "@/components/experience/ExperienceContent";

export const metadata = {
  title: "Yash Gandhi — Experience",
};

export default function ExperiencePage() {
  return (
    <PageShell maxWidthClassName="max-w-7xl">
      <ExperienceContent />
    </PageShell>
  );
}
