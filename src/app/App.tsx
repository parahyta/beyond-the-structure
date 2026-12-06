import { Navigation } from "@/components/layout/Navigation";
import { sections } from "@/content/sections";
import { useChapter } from "@/hooks/useChapter";
export function App() {
  const chapter = useChapter();
  return (
    <>
      <Navigation chapter={chapter} />

      <main>
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="min-h-[70vh] scroll-mt-28 p-10"
          >
            {section.id === "hero" ? (
              <h1>Beyond The Structure</h1>
            ) : (
              <h2>{section.label}</h2>
            )}
          </section>
        ))}
      </main>
    </>
  );
}
