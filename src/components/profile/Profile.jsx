import person from "../../assets/images/person.webp";
import Section from "../ui/Section";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import SocialMedia from "../common/socialMedia/SocialMedia";

const Profile = () => (
  <Section id="profile" shape="portrait">
    <Container>
      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* The 3D stage draws the particle portrait here; the photo is the fallback. */}
        <div data-slot data-grab role="img" aria-label="Portrait of Ahmed Sohail" className="stage-slot">
          <img src={person} alt="" width="904" height="962" />
        </div>
        <div>
          <Heading>From solar panels to AI agents</Heading>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-ink-soft">
            I started out designing rooftop solar systems. Now I build the
            software around them: panel-defect detection, yield forecasting,
            demand-side response, and quote engines.
          </p>
          <p className="mt-4 max-w-[36rem] text-lg leading-relaxed text-ink-soft">
            The same skills work outside energy, so I also build voice agents,
            retrieval pipelines and n8n automations. I&rsquo;m CAPM certified,
            and I run Solar4U, a YouTube channel about solar with over 1,000
            subscribers.
          </p>
          <div className="mt-8">
            <SocialMedia />
          </div>
        </div>
      </div>
    </Container>
  </Section>
);

export default Profile;
