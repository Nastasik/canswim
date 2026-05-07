import * as React from "react";

type TournamentCtaButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  containerClassName?: string;
};

export function TournamentCtaButton({
  containerClassName = "",
  className = "",
  type = "button",
  children = "Хочу на турнир SPN",
  ...props
}: TournamentCtaButtonProps) {
  return (
    <div
      className={[
        "inline-flex rounded-[36px] bg-gradient-to-br from-white to-sky-300 p-[5px] shadow-[0_12px_30px_rgba(180,222,255,0.4)]",
        containerClassName,
      ].join(" ")}
    >
      <button
        type={type}
        className={[
          "rounded-[32px] bg-[#4054B2] px-8 py-4 text-2xl font-semibold tracking-wide text-white transition hover:bg-[#4b61c6] sm:text-2xl",
          className,
        ].join(" ")}
        {...props}
      >
        {children}
      </button>
    </div>
  );
}
