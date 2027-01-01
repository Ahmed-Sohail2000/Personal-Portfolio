import Section from "../ui/Section";
import Container from "../ui/Container";
import Heading from "../ui/Heading";

const [lead, ...others] = [
  {
    message:
      "Outstanding professional — goes above and beyond to satisfy his clients. We look forward to working with Ahmed many more times.",
    name: "Matt",
    location: "Australia",
  },
  {
    message: "Great job, highly recommended. Clear communication throughout.",
    name: "Tanveer Singh",
    location: "Singapore",
  },
  {
    message:
      "Professional, reliable, and creative. Delivered on time with amazing results.",
    name: "AJ Caine",
    location: "United States",
  },
];

const Author = ({ person }) => (
  <figcaption className="mt-5">
    <span className="font-semibold">{person.name}</span>
    <span className="text-ink-muted">, {person.location}</span>
  </figcaption>
);

const Testimonial = () => (
  <Section id="testimonials">
    <Container>
      <Heading className="mb-10">What clients say</Heading>
      <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        <figure className="panel flex flex-col justify-between p-8 sm:p-12">
          <blockquote className="font-display text-[clamp(1.4rem,2.7vw,2.1rem)] font-medium leading-[1.2] tracking-[-0.025em]">
            &ldquo;{lead.message}&rdquo;
          </blockquote>
          <Author person={lead} />
        </figure>
        <div className="grid gap-4">
          {others.map((t) => (
            <figure key={t.name} className="panel p-8">
              <blockquote className="text-lg leading-relaxed">&ldquo;{t.message}&rdquo;</blockquote>
              <Author person={t} />
            </figure>
          ))}
        </div>
      </div>
    </Container>
  </Section>
);

export default Testimonial;
