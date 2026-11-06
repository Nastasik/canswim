import * as React from "react";

type ButtonVariant =
  | "primary"
  | "outline"
  | "outline-dark"
  | "grey"
  | "colored"
  | "orange"
  | "link"
  | "simple";
type ButtonSize = "smm" | "sm" | "md";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  type?: string;
};

export function Button({
  className = "",
  variant = "outline",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  const base =
    "rounded-3xl font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 w-full md:w-auto";

  const variants: Record<ButtonVariant, string> = {
    primary: "bg-zinc-900 text-white hover:bg-zinc-700",
    outline:
      "border border-2 border-zinc-100 bg-none text-zinc-100 hover:bg-zinc-300",
    "outline-dark":
      "border border-2 border-custom-blue bg-none text-custom-blue hover:bg-zinc-300",
    grey: "bg-custom-blue bg-opacity-40 text-white",
    colored:
      "border border-2 border-custom-blue text-custom-blue bg-opacity-40 bg-custom-cyan px-[24px]",
    orange: "text-white bg-custom-orange px-[24px]",
    link: "text-custom-blue bg-none px-[24px]",
    simple: "text-black bg-none",
  };

  const sizes: Record<ButtonSize, string> = {
    smm: "text-[16px]",
    sm: "px-3 py-2 text-[24px]",
    md: "px-3 py-2 text-[32px]",
  };

  return (
    <button
      type={type}
      className={[base, variants[variant], sizes[size], className].join(" ")}
      {...props}
    />
  );
}
