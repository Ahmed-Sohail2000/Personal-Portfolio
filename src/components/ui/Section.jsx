const Section = ({ id, shape = "field", className = "", children }) => (
  <section id={id} data-shape={shape} className={`scroll-mt-10 py-20 sm:py-32 ${className}`}>
    {children}
  </section>
);

export default Section;
