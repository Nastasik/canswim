import * as React from "react";
import { Text } from "./Text";

type IconCardProps = {
  children?: React.ReactNode;
  textPosition?: "between" | "center";
  padding?: "0" | "8" | "16";
  className?: string;
  icon?: any; //React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export function IconCard({ className = "", children, icon }: IconCardProps) {
  const Icon = icon;

  return (
    <div className={`flex p-2 w-full items-center`}>
      <div>{icon ? <Icon /> : null}</div>
      <div
        className={`${className} flex text-custom-blue  flex-col p-2 mr-[24px]`}
      >
        <Text as="p" size="sm" weight="bold" color="white">
          {children}
        </Text>
      </div>
    </div>
  );
}
