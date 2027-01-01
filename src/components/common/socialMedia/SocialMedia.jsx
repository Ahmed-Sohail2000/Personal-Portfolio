import {
  faLinkedin,
  faGithub,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const socialIcons = [
  {
    icon: faLinkedin,
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/ahmed-sohail/",
  },
  {
    icon: faGithub,
    label: "GitHub",
    link: "https://github.com/Ahmed-Sohail2000",
  },
  {
    icon: faYoutube,
    label: "YouTube",
    link: "https://www.youtube.com/channel/UCQ0kqwFMFfJftXCPuz-TKzA",
  },
  {
    icon: faEnvelope,
    label: "Email",
    link: "mailto:ahmedsohail02000@gmail.com",
  },
];

const SocialMedia = () => (
  <div className="flex items-center gap-3">
    {socialIcons.map((item) => {
      const external = item.link.startsWith("http");
      return (
        <a
          key={item.label}
          href={item.link}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={item.label}
          className="btn btn-plain btn-icon"
        >
          <FontAwesomeIcon icon={item.icon} className="text-lg" />
        </a>
      );
    })}
  </div>
);

export default SocialMedia;
