import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

const NotFound = () => (
  <section data-shape="field" className="flex flex-1 items-center py-32">
    <Container className="w-full">
      <h1 className="font-display text-[clamp(2.2rem,5.2vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em]">
        This page doesn&rsquo;t exist
      </h1>
      <p className="mb-8 mt-6 max-w-[31rem] text-lg leading-relaxed text-ink-soft">
        The link may be old or mistyped. Everything is on the home page.
      </p>
      <Button as="a" href="/">Go to the home page</Button>
    </Container>
  </section>
);

export default NotFound;
