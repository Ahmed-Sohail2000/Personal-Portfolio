import Container from "../ui/Container";
import SocialMedia from "../common/socialMedia/SocialMedia";
import Form from "./Form";

const Contact = () => (
  <section id="contact" data-shape="field" className="scroll-mt-10 py-20 sm:py-32">
    <Container>
      <h2 className="font-display text-xl font-medium text-ink-soft">Have a project or a role in mind?</h2>
      <a href="mailto:ahmedsohail02000@gmail.com" className="big-email">
        ahmedsohail02000<wbr />@gmail.com
      </a>
      <div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="max-w-sm text-lg leading-relaxed text-ink-soft">
            I&rsquo;m open to freelance, contract and full-time roles in AI
            engineering. I usually reply within a day.
          </p>
          <div className="mt-7">
            <SocialMedia />
          </div>
        </div>
        <Form />
      </div>
    </Container>
  </section>
);

export default Contact;
