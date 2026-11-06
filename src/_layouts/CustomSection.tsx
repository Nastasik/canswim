import { Text } from "@/_components/Text";
import React from "react";

type CustomSectionProps = {
  children?: React.ReactNode;
  title?: string;
  direction?: string;
  className?: string;
  background?: "colored" | "white" | "border";
};

export function CustomSection({
  className = "",
  title,
  direction = "column",
  background = "colored",
  children,
}: CustomSectionProps) {
  const DIRECTIONS: any = {
    row: "flex justify-between",
    wrap: "flex flex-wrap gap-3",
    column: "",
  };

  const BACKGROUND: any = {
    white: "bg-white",
    colored: "",
    border: "",
  };

  const isBorder =
    background === "border"
      ? "rounded-2xl border border-zinc-200 bg-white mx-auto"
      : "";

  // const BORDER: any = {
  //   border: "rounded-2xl border border-zinc-200 bg-white mx-auto",
  //   colored: "",
  //   white: ""
  // }

  return (
    <section className={`relative ${className} ${BACKGROUND[background]}`}>
      <div className={` ${isBorder} w-full p-5 my-5 opacity-80`}>
        {title ? (
          <Text as="h2" size="xl" weight="bold" className="flex justify-center">
            {title}
          </Text>
        ) : null}
        <div className={`${DIRECTIONS[direction]} items-center`}>
          {children}
        </div>
      </div>
    </section>
  );
}
