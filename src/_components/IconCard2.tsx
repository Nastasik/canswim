import * as React from "react";
import { Text } from "./Text";

type IconCard2Props = {
  text?: string;
  title: string;
  textPosition?: "between" | "center";
  padding?: "0" | "8" | "16";
  className?: string;
  icon?: any; //React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export function IconCard2({
  className = "",
  text,
  title,
  icon,
}: IconCard2Props) {
  const Icon = icon;

  return (
    <div
      className={[
        "flex min-h-0 w-full min-w-0 flex-col justify-between rounded-3xl bg-custom-blue bg-opacity-60 p-2 sm:p-3 md:p-4 aspect-square",
        className,
      ].join(" ")}
    >
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-1 pt-1">
        {Icon ? (
          <Icon
            className="h-9 w-9 shrink-0 sm:h-11 sm:w-11 md:h-12 md:w-12"
            aria-hidden
          />
        ) : null}
      </div>
      <div className="flex shrink-0 flex-col gap-0.5 px-1 pb-1">
        <Text
          as="p"
          size="xxs"
          weight="bold"
          color="white"
          position="center"
          className="text-[11px] leading-tight sm:text-[13px] md:text-sm"
        >
          {title}
        </Text>
        {text ? (
          <Text
            as="p"
            size="xxxs"
            color="white"
            position="center"
            className="text-[10px] leading-snug sm:text-[11px] md:text-xs"
          >
            {text}
          </Text>
        ) : null}
      </div>
    </div>
  );
}
