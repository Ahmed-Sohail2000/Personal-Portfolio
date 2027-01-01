import { useEffect } from "react";
import Introduction from "../components/introduction/Introduction";
import Projects from "../components/projects/Projects";
import Testimonial from "../components/testimonial/Testimonial";
import Experience from "../components/experience/Experience";
import Profession from "../components/profession/Profession";
import Profile from "../components/profile/Profile";
import Contact from "../components/contact/Contact";

const Home = () => {
  // This page is lazy-loaded, so the browser's own jump to #section runs too early.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <main>
      <Introduction />
      <Projects />
      <Testimonial />
      <Experience />
      <Profession />
      <Profile />
      <Contact />
    </main>
  );
};

export default Home;
