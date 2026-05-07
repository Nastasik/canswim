import * as React from "react";

type TextSize = "xxxs" | "xxs" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
type TextWeight = "normal" | "medium" | "semibold" | "bold";
type TextColor = "blue" | "white";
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
  font = "standard",
  className = "",
  color = "blue",
  position = 'left',
  ...props
}: TextProps) {
  const Component = as;

  const sizes: Record<TextSize, string> = {
    xxxs: "text-[12px]",
    xxs: "text-[16px]",
    xs: "text-[20px]",
    sm: "text-[24px]",
    md: "text-[32px]",
    lg: "text-[48px]",
    xl: "text-[64px]",
    xxl: "text-[128px] leading-[128px]",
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
    playpen: "font-['Playpen Sans']"
  };

  const colors: any = {
    blue: "text-custom-blue",
    white: "text-white",
  }

  const positions: any = {
    center: "text-center",//"flex justify-center",
    left: "",
  }

  const base = "whitespace-pre-wrap"

  return (
    <Component
      className={[base, positions[position], colors[color], fonts[font], sizes[size], weights[weight], className].join(" ")}
      {...props}
    />
  );
}

