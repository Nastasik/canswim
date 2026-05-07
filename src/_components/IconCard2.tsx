import * as React from "react";
import { Text } from "./Text";

type IconCard2Props = {
    text?: string;
    title: string;
    textPosition?: 'between' | 'center';
    padding?: '0' | '8' | '16';
    className?: string;
    icon?: any//React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export function IconCard2({
  className = "",
  text,
  title,
  icon,
}: IconCard2Props) {

  const Icon = icon;

  return (
    <div className={`${className} flex flex-col justify-between items-center rounded-3xl bg-custom-blue bg-opacity-60 p-2 w-[180px] h-[180px] items-center`}>
      <div className="p-6">{icon ? <Icon /> : null}</div>
      <div className={`${className} flex text-custom-blue  flex-col p-2 mr-[24px]`}>
        <Text as="p" size="xxs" weight="bold" color="white">{title}</Text>
        <Text as="p" size="xxxs" color="white">{text}</Text>
      </div>
    </div>
  );
}

