const Tag = ({ children, className = "" }) => (
  <span
    className={`inline-flex items-center rounded-md bg-raised px-2.5 py-1 text-[15px] text-ink ${className}`}
  >
    {children}
  </span>
);

export default Tag;
