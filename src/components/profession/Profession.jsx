import Section from "../ui/Section";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Roles from "./Roles";

const rolesData = [
  {
    title: "AI engineering",
    description:
      "LLM applications from first prompt to production rollout, including evaluation and guardrails.",
  },
  {
    title: "RAG and LLM pipelines",
    description:
      "Search and grounded answers over your own data, with tests that show when an answer is wrong.",
  },
  {
    title: "n8n automation",
    description:
      "Workflows and agents that connect your tools and remove the manual steps between them.",
  },
];

const Profession = () => (
  <Section id="services">
    <Container>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Heading>What I can do for you</Heading>
        <div>
          {rolesData.map((role) => (
            <Roles key={role.title} role={role} />
          ))}
        </div>
      </div>
    </Container>
  </Section>
);

export default Profession;
