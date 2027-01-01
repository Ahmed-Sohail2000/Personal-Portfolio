import { useEffect, useRef, useState } from "react";
import { projects } from "../../data/projects";
import Container from "../ui/Container";
import Button from "../ui/Button";

const Projects = () => {
  const [active, setActive] = useState(projects[0].slug);
  const list = useRef(null);
  const tabs = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.shape)),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    list.current.querySelectorAll("[data-shape]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Keep the current tab in view on narrow screens, without moving the page.
  useEffect(() => {
    const bar = tabs.current;
    const tab = bar.querySelector("[aria-current]");
    if (tab) bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2 });
  }, [active]);

  return (
    <section id="projects" className="relative scroll-mt-0">
      <h2 className="sr-only">Selected work</h2>
      <div className="sticky top-16 z-20 border-y border-line bg-surface/75 backdrop-blur-md">
        <Container>
          <nav ref={tabs} aria-label="Projects" className="tabs">
            {projects.map((p) => (
              <a
                key={p.slug}
                href={`#project-${p.slug}`}
                aria-current={active === p.slug ? "true" : undefined}
                className="tab"
              >
                {p.short}
              </a>
            ))}
          </nav>
        </Container>
      </div>

      <div ref={list}>
        {projects.map((p) => (
          <article
            key={p.slug}
            id={`project-${p.slug}`}
            data-shape={p.slug}
            className="relative flex min-h-svh scroll-mt-0 items-end pb-10 pt-[58svh] side:items-center side:pb-8 side:pt-36"
          >
            <div data-grab className="grab" />
            <Container className="pointer-events-none relative">
              <div className="project-copy pointer-events-auto max-w-[31rem] side:max-lg:max-w-[48%]">
                <h3 className="font-display text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.035em]">
                  {p.title}
                </h3>
                <p className="mt-5 text-lg leading-relaxed text-ink-soft">{p.blurb}</p>
                <p className="mt-5 text-[15px] text-ink-muted">
                  {p.year}, built with {p.tags.join(", ")}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  {p.demo && (
                    <Button as="a" href={p.demo} target="_blank" rel="noopener noreferrer">
                      Open live demo
                    </Button>
                  )}
                  <Button
                    as="a"
                    variant={p.demo ? "plain" : "primary"}
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View code for ${p.title}`}
                  >
                    View code
                  </Button>
                </div>
              </div>
            </Container>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
