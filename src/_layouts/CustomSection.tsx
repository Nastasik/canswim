import React, { useMemo } from "react";

type CustomSectionProps = {
    children?: React.ReactNode;
    title?: string;
    direction?: string;
    className?: string;
    background?: 'colored' | 'white';
};

export function CustomSection({
  className = "",
  title,
  direction = "column",
  background = 'colored',
  children,
}: CustomSectionProps) {

  const DIRECTIONS: any = {
    row: "flex justify-between",
    column: "",
  };

  const BACKGROUND: any = {
    white: "bg-white",
    colored: "",
  };

  const isBorder = useMemo(() => background === 'colored' ? "rounded-2xl border border-zinc-200" : "", [background]);
  
  return (
     <section className={`${className} ${BACKGROUND[background]}`}>
        <div className={`${isBorder} bg-white p-5 mx-6 my-12 opacity-80`}>
          {title ? <h2 className="flex justify-center text-lg font-medium">{title}</h2> : null}
          <div className={`${DIRECTIONS[direction]} items-center`}>
            {children}
          </div>
        </div>
      </section>
  );
}

