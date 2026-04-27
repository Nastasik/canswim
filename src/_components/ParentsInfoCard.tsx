import * as React from "react";
import { InfoCard } from "./InfoCard";

type ParentsInfoCardProps = {
    infoForParticipant?: string;
    title?: string;
    infoForParents?: string;
    part1Title?: string;
    part2Title?: string;
    className?: string;
};

export function ParentsInfoCard({
  className = "",
  title,
  part1Title,
  part2Title,
  infoForParents,
  infoForParticipant, 
}: ParentsInfoCardProps) {
  return (
    <div className="p-2">
        {title ? <h2 className="flex justify-center">{title}</h2> : null}
        <div className="flex text-xs justify-between" >
            {infoForParents ? <InfoCard className="w-80" padding="8" titlePosition="center" title={part1Title} text={infoForParents}/> : null}
            {infoForParticipant ? <InfoCard className="w-80" padding="8" titlePosition="center" title={part2Title} text={infoForParticipant}/> : null}
        </div>
    </div>
  );
}

