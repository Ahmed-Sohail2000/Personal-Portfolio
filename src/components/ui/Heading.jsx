const Heading = ({ children, className = "" }) => (
  <h2
    className={`font-display text-[clamp(2rem,4.6vw,3.25rem)] font-medium leading-[1.04] tracking-[-0.035em] ${className}`}
  >
    {children}
  </h2>
);

export default Heading;
