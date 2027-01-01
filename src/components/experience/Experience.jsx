import Section from "../ui/Section";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Tag from "../ui/Tag";

// Taken from public/resume.pdf. Add newer AI roles at the top.
const track = [
  {
    role: "Junior Optimization Engineer",
    place: "Naffco, Dubai",
    dates: "Apr – Nov 2024",
    detail:
      "Reviewed drawings, quantities and budgets for fire alarm and fire fighting systems in residential and commercial buildings.",
  },
  {
    role: "Energy Systems Volunteer",
    place: "Aga Khan University Hospital, Karachi",
    dates: "Sep 2023 – Mar 2024",
    detail:
      "Supervised cleaning inspections of a 550 kW solar plant and analysed the hospital's electricity, gas and water use.",
  },
  {
    role: "Solar Design Engineer",
    place: "Freelance on Fiverr",
    dates: "Nov 2021 – Oct 2022",
    detail:
      "Designed and quoted rooftop solar for 15+ international projects, with 5-star reviews.",
  },
  {
    role: "BEng Electrical and Electronic Engineering",
    place: "Heriot-Watt University, Dubai",
    dates: "2017 – 2020",
    detail: "First Class Honours.",
  },
];

const stack = [
  { name: "AI", items: ["LLMs", "RAG", "AI agents", "Voice AI", "Vector search", "Evaluation", "PyTorch"] },
  { name: "Code and automation", items: ["Python", "TypeScript", "Next.js", "n8n"] },
  { name: "Solar and electrical", items: ["PVsyst", "HelioScope", "OpenSolar", "AutoCAD", "MATLAB Simulink"] },
];

const Experience = () => (
  <Section id="experience">
    <Container>
      <div className="grid gap-14 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <Heading className="mb-10">Experience</Heading>
          <ol className="timeline">
            {track.map((t) => (
              <li key={t.role}>
                <p className="text-[15px] tabular-nums text-ink-muted">{t.dates}</p>
                <h3 className="mt-0.5 font-display text-xl font-semibold tracking-[-0.015em]">{t.role}</h3>
                <p className="font-medium">{t.place}</p>
                <p className="mt-1.5 max-w-[34rem] text-ink-soft">{t.detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="panel self-start p-7 sm:p-8">
          <h2 className="font-display text-2xl font-medium tracking-[-0.02em]">Tools I use</h2>
          {stack.map((s) => (
            <div key={s.name} className="mt-6">
              <h3 className="font-semibold">{s.name}</h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <Tag key={i}>{i}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  </Section>
);

export default Experience;
