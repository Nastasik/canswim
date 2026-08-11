import React, { useCallback, useState } from "react";
import { Text } from "./Text";
import Plus from "../../public/icons/plus.svg";
import Minus from "../../public/icons/minus.svg";

type FAQCardProps = {
  text?: string;
  answer: string;
  className?: string;
  // icon?: any//React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export function FAQCard({ className = "", text, answer }: FAQCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = useCallback(() => {
    setIsOpen((open) => !open);
  }, []);

  return (
    <div className={`w-full ${className}`}>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-start justify-between gap-3 rounded-2xl p-2 text-left transition-colors hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-custom-blue"
      >
        <div className="flex min-w-0 flex-1 flex-col pr-2">
          <Text as="p" size="md" weight="bold">
            {answer}
          </Text>
          <div
            className={[
              "grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none",
              isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            ].join(" ")}
          >
            <div className="min-h-0 overflow-hidden">
              {text ? (
                <div className="pt-3">
                  <Text as="p" size="xs">
                    {text}
                  </Text>
                </div>
              ) : null}
            </div>
          </div>
        </div>
        <span
          className="flex h-[65px] w-[65px] shrink-0 items-center justify-center transition-transform duration-300 ease-in-out motion-reduce:transition-none"
          aria-hidden
        >
          {isOpen ? (
            <Minus className="h-10 w-10 shrink-0 [&_.cls-1]:stroke-custom-blue" />
          ) : (
            <Plus className="h-10 w-10 shrink-0 [&_.st0]:fill-custom-blue" />
          )}
        </span>
      </button>
    </div>
  );
}
