const Footer = () => (
  <footer className="border-t border-line py-8 text-ink-soft">
    <div className="mx-auto flex max-w-[75rem] flex-wrap justify-between gap-4 px-6 text-[15px] sm:px-10">
      <span>© {new Date().getFullYear()} Ahmed Sohail</span>
      <a href="/resume.pdf" download className="underline underline-offset-4">Download CV</a>
    </div>
  </footer>
);

export default Footer;
