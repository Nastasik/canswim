import * as React from "react";
import { Text } from "./Text";

type IconButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: any; //React.ComponentType<React.SVGProps<SVGSVGElement>>;
  onClick: () => void;
};

export function IconButton({ icon, onClick }: IconButtonProps) {
  const Icon = icon;

  return (
    <button className="border-none text-custom-blue w-[65px]" onClick={onClick}>
      <Icon fill={"custom-blue"} />
    </button>
  );
}
