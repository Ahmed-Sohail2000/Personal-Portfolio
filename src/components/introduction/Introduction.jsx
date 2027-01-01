import person from "../../assets/images/person.webp";
import Container from "../ui/Container";
import Button from "../ui/Button";

const facts = [
  { value: "1+ years", label: "building AI that runs in production" },
  { value: "6 projects", label: "on GitHub, from voice agents to solar forecasting" },
  { value: "15+ solar designs", label: "for clients in the US, UK, Australia and UAE" },
  { value: "First Class", label: "BEng, Electrical and Electronic Engineering" },
];

const Introduction = () => (
  <section id="introduction">
    <div data-shape="portrait" className="relative flex min-h-svh flex-col">
      <div data-grab className="grab" />
      <img src={person} alt="Ahmed Sohail" className="stage-fallback" />
      <Container className="pointer-events-none relative flex flex-1 items-end pb-10 pt-[54svh] side:items-center side:pb-8 side:pt-20">
        <div className="pointer-events-auto max-w-[40rem] side:max-lg:max-w-[52%]">
          <h1 className="font-display text-[clamp(2.2rem,5.2vw,4.5rem)] side:max-lg:text-[2rem] font-medium leading-[1.02] tracking-[-0.04em]">
            I build AI agents, and I know how the power grid works.
          </h1>
          <p className="mt-6 max-w-[31rem] text-lg leading-relaxed text-ink-soft">
            I&rsquo;m Ahmed Sohail, an AI engineer with an electrical
            engineering degree. I ship voice agents, retrieval systems and
            automations, many of them for solar and energy.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button as="a" href="/#projects">See the work</Button>
            <Button as="a" href="/resume.pdf" download variant="plain">Download CV</Button>
          </div>
        </div>
      </Container>
      <Container className="pointer-events-none relative pb-8">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.value}>
              <dt className="text-lg font-semibold">{f.value}</dt>
              <dd className="mt-0.5 max-w-[15rem] text-[15px] leading-snug text-ink-soft">{f.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  </section>
);

export default Introduction;
