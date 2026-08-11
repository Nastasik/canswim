import Link from "next/link";
import * as React from "react";

const innerClasses =
  "inline-flex items-center justify-center rounded-[32px] bg-[#4054B2] px-8 py-4 text-2xl font-semibold tracking-wide text-white no-underline transition hover:bg-[#4b61c6] sm:text-2xl";

type TournamentCtaButtonProps = {
  containerClassName?: string;
  href?: string;
  children?: React.ReactNode;
  className?: string;
} & Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "className"
>;

export function TournamentCtaButton({
  containerClassName = "",
  className = "",
  type = "button",
  children = "Хочу на турнир SPN",
  href,
  ...props
}: TournamentCtaButtonProps) {
  const innerClassName = [innerClasses, className].filter(Boolean).join(" ");

  return (
    <div
      className={[
        "inline-flex rounded-[36px] bg-gradient-to-br from-white to-sky-300 p-[5px] shadow-[0_12px_30px_rgba(180,222,255,0.4)]",
        containerClassName,
      ].join(" ")}
    >
      {href ? (
        <Link href={href} className={innerClassName}>
          {children}
        </Link>
      ) : (
        <button type={type} className={innerClassName} {...props}>
          {children}
        </button>
      )}
    </div>
  );
}
