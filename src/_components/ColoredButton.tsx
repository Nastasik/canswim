import * as React from "react";

type ColoredButtonVariant = "primary" | "outline";
type ColoredButtonSize = "sm" | "md";

type ColoredButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ColoredButtonVariant;
  size?: ColoredButtonSize;
  className?: string;
  type?: string;
  text: string;
};

export function ColoredButton({
  className = "",
  variant = "primary",
  size = "md",
  type = "button",
  text,
  ...props
}: ColoredButtonProps) {
  const base =
    "rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-white to-[#00FFFF]";

  const variants: Record<ColoredButtonVariant, string> = {
    primary: "bg-zinc-900 text-white hover:bg-zinc-700",
    outline: "border border-zinc-300 bg-none text-zinc-900 hover:bg-zinc-100",
  };

  const sizes: Record<ColoredButtonSize, string> = {
    sm: "px-3 py-2 text-xs",
    md: "px-3 py-2 text-sm",
  };

  return (
    <button
      type={type}
      className={[base, variants[variant], sizes[size], className].join(" ")}
      {...props}
    >
      {text}
      {/* <span className="relative w-full px-5 py-2.5 transition-all ease-in duration-75 bg-white rounded-md group-hover:bg-opacity-0">
        {text}
      </span> */}
    </button>
  );
}
