import PageShell from "@/components/ide/PageShell";
import SkillsGrid from "@/components/skills/SkillsGrid";

export const metadata = {
  title: "Yash Gandhi — Skills",
};

export default function SkillsPage() {
  return (
    <PageShell>
      <SkillsGrid />
    </PageShell>
  );
}
