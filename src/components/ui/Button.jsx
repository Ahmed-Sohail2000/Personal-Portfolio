import { createElement } from "react";

const variants = {
  primary: "btn-primary",
  plain: "btn-plain",
};

const Button = ({ as = "button", variant = "primary", className = "", children, ...props }) =>
  createElement(
    as,
    { className: `btn ${variants[variant] || variants.primary} ${className}`, ...props },
    children
  );

export default Button;
