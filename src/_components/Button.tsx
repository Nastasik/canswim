import * as React from "react";

type ButtonVariant = "primary" | "outline";
type ButtonSize = "sm" | "md";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  className = "",
  variant = "outline",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  const base =
    "rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";

  const variants: Record<ButtonVariant, string> = {
    primary: "bg-zinc-900 text-white hover:bg-zinc-700",
    outline: "border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100",
  };

  const sizes: Record<ButtonSize, string> = {
    sm: "px-3 py-2 text-xs",
    md: "px-3 py-2 text-sm",
  };

  return (
    <button
      type={type}
      className={[base, variants[variant], sizes[size], className].join(" ")}
      {...props}
    />
  );
}

