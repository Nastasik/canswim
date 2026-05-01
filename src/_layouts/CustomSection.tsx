import * as React from "react";

type CustomSectionProps = {
    children?: React.ReactNode;
    title?: string;
    direction?: string;
    className?: string;
};

export function CustomSection({
  className = "",
  title,
  direction = "column",
  children,
}: CustomSectionProps) {

  const DIRECTIONS: any = {
    row: "flex justify-between",
    column: "",
  };

  return (
     <section className={className}>
      <div className={`rounded-2xl border border-zinc-200 bg-white p-5 mx-6 my-12 opacity-80`}>
        {title ? <h2 className="flex justify-center text-lg font-medium">{title}</h2> : null}
        <div className={`${DIRECTIONS[direction]} items-center`}>
          {children}
        </div>
        </div>
      </section>
  );
}

