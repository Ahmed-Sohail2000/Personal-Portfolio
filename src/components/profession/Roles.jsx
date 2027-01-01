const Roles = ({ role }) => (
  <div className="grid gap-2 border-t border-line py-7 sm:grid-cols-[14rem_1fr] sm:gap-8">
    <h3 className="font-display text-xl font-semibold leading-tight tracking-[-0.015em]">{role.title}</h3>
    <p className="text-lg leading-relaxed text-ink-soft">{role.description}</p>
  </div>
);

export default Roles;
