import CaseReveal from "@/components/CaseReveal";
import "./case-manhua.css";

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="cs-manhua">
      {children}
      <CaseReveal />
    </div>
  );
}
