import React, { useCallback, useMemo, useState } from "react";
import { Text } from "./Text";
import { IconButton } from "./IconButton";
import Plus from "../../public/icons/plus.svg";
import Minus from "../../public/icons/minus.svg";

type FAQCardProps = {
    text?: string;
    answer: string;
    className?: string;
    // icon?: any//React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export function FAQCard({
  className = "",
  text,
  answer
//   icon,
}: FAQCardProps) {
    const [isOpen, setIsOpen] = useState(false);
    const icon = useMemo(() => isOpen ? Minus : Plus, [isOpen])
    const onClick = useCallback(() => isOpen ? setIsOpen(false) : setIsOpen(true), [isOpen]);

  return (
    <div className={`flex p-2 w-full items-start justify-between`}>   
      <div className={`${className} flex flex-col p-2 mr-[24px]`}>
        <Text as="p" size="md" weight="bold">{answer}</Text>
        {isOpen ? <Text as="p" size="xs" >{text}</Text> : null}
      </div>
      <IconButton icon={icon} onClick={onClick} />
    </div>
  );
}

