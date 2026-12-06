import { Navigation } from "@/components/layout/Navigation";
import { PageLayout } from "@/components/layout/PageLayout";
import { sections } from "@/content/sections";
import { useChapter } from "@/hooks/useChapter";
import { Hero } from "@/features/hero/Hero";
import { SummarySection } from "@/features/professional/SummarySection";
import { EducationSection } from "@/features/professional/EducationSection";
import { ExperienceSection } from "@/features/professional/ExperienceSection";
import { AchievementsSection } from "@/features/professional/AchievementsSection";
import { CertificationsSection } from "@/features/professional/CertificationsSection";

export function App() {
  const { chapter, activeExperienceId } = useChapter();

  const narrativeSections = sections.filter(
    (section) =>
      section.id !== "hero" &&
      section.id !== "gallery" &&
      section.id !== "contact",
  );

  const wideSections = sections.filter(
    (section) => section.id === "gallery" || section.id === "contact",
  );

  return (
    <>
      <Navigation chapter={chapter} />

      <PageLayout
        chapter={chapter}
        hero={<Hero />}
        afterNarrative={wideSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            tabIndex={-1}
            className="wide-section layout-placeholder"
          >
            <h2>{section.label}</h2>
          </section>
        ))}
      >
        {narrativeSections.map((section) => {
          switch (section.id) {
            case "summary":
              return <SummarySection key={section.id} />;

            case "education":
              return <EducationSection key={section.id} />;

            case "experience":
              return (
                <ExperienceSection
                  key={section.id}
                  activeExperienceId={activeExperienceId}
                />
              );

            case "achievements":
              return <AchievementsSection key={section.id} />;

            case "certifications":
              return <CertificationsSection key={section.id} />;
            default:
              return (
                <section
                  key={section.id}
                  id={section.id}
                  tabIndex={-1}
                  className="content-section layout-placeholder"
                >
                  <h2>{section.label}</h2>
                </section>
              );
          }
        })}
      </PageLayout>
    </>
  );
}
