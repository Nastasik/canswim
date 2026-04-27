import * as React from "react";

type InfoCardProps = {
    title?: string;
    text?: string;
    titlePosition?: 'between' | 'center';
    padding?: '0' | '8' | '16'
    className?: string;
};

export function InfoCard({
  className = "",
  title,
  text,
  padding='0',
  titlePosition = 'between',
}: InfoCardProps) {

  const TITLE_POSITION: any = {
    between: "flex w-full justify-between",
    center: "flex w-full justify-center",
  };

  const PADDING: any = {
    '0': "",
    '8': "p-2",
    '16': "p-4"
  }

  return (
    <div className={`${className} flex items-baseline flex-col p-2`}>
      {title ? <h2 className={`text-lg ${TITLE_POSITION[titlePosition]} ${PADDING[padding]} font-medium`}>{title}</h2> : null}
      <p className="text-xs text-zinc-500">{text}</p>
    </div>
  );
}

