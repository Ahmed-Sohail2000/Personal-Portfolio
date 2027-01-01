const Section = ({ id, className = "", children }) => (
  <section id={id} data-shape="field" className={`scroll-mt-10 py-20 sm:py-32 ${className}`}>
    {children}
  </section>
);

export default Section;
