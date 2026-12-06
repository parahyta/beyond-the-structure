import { Navigation } from "@/components/layout/Navigation";
import { PageLayout } from "@/components/layout/PageLayout";
import { sections } from "@/content/sections";
import { useChapter } from "@/hooks/useChapter";

export function App() {
  const chapter = useChapter();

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
        hero={
          <section id="hero" className="hero" tabIndex={-1}>
            <h1>Beyond The Structure</h1>
          </section>
        }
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
        {narrativeSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            tabIndex={-1}
            className="content-section layout-placeholder"
          >
            <h2>{section.label}</h2>
          </section>
        ))}
      </PageLayout>
    </>
  );
}
