import * as React from "react";

type TextSize =
  "xxxs" | "xxs" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "xls";
type TextWeight = "normal" | "medium" | "semibold" | "bold";
type TextColor = "blue" | "white" | "grey";
type TextPosition = "center" | "left";

type TextProps = React.HTMLAttributes<HTMLElement> & {
  as?: "p" | "span" | "div" | "label" | "h1" | "h2";
  font?: string;
  size?: TextSize;
  weight?: TextWeight;
  color?: TextColor;
  position?: TextPosition;
};

export function Text({
  as = "div",
  size = "md",
  weight = "normal",
  font = "playpen",
  className = "",
  color = "blue",
  position = "left",
  ...props
}: TextProps) {
  const Component = as;

  // const sizes: Record<TextSize, string> = {
  //   xxxs: "text-[12px]",
  //   xxs: "text-[16px]",
  //   xs: "text-[20px]",
  //   sm: "text-[24px]",
  //   md: "text-[32px]",
  //   lg: "text-[48px]",
  //   xl: "text-[64px]",
  //   xxl: "text-[128px] leading-[128px]",
  // };
  const sizes: Record<TextSize, string> = {
    xxxs: "text-[0.75rem]",
    xxs: "text-[1rem]",
    xs: "text-[1.25rem]",
    sm: "text-[1.5rem]",
    md: "text-[1.875rem]",
    lg: "text-[1.5rem] sm:text-[2.5rem] md:text-[2.5rem] lg:text-[3rem]",
    xl: "text-[3.75rem]",
    xls: "text-[4rem] sm:text-[3.55rem] md:text-[4rem] lg:text-[6rem]", //"text-[2.5rem] sm:text-[2.55rem] md:text-[3rem] lg:text-[4rem]",
    xxl: "text-[8rem] leading-[128px]",
  };
  const weights: Record<TextWeight, string> = {
    normal: "font-normal",
    medium: "font-medium",
    semibold: "font-semibold",
    bold: "font-bold",
  };

  const fonts: any = {
    standard: "",
    rubik: "font-['Rubik One'] leading-none",
    inter: "font-['Inter']",
    playpen: "font-['Playpen Sans']",
    alumnisans: "font-['Alumnisans']",
    montserrat: "font-['Montserrat']",
  };

  const colors: any = {
    blue: "text-custom-blue",
    white: "text-white",
    grey: "text-custom-grey-dark",
  };

  const positions: any = {
    center: "text-center", //"flex justify-center",
    left: "",
  };

  const base = "whitespace-pre-wrap z-10";

  return (
    <Component
      className={[
        base,
        positions[position],
        colors[color],
        fonts[font],
        sizes[size],
        weights[weight],
        className,
      ].join(" ")}
      {...props}
    />
  );
}
