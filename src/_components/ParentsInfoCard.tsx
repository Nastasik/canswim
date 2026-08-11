import * as React from "react";
import { InfoCard } from "./InfoCard";
import { Text } from "./Text";
import { Button } from "./Button";

type ParentsInfoCardProps = {
  competitionEvent?: string;
  time?: string;
  details?: string;
  buttons?: string[];
  className?: string;
};

export function ParentsInfoCard({
  className = "",
  time,
  buttons,
  details,
  competitionEvent,
}: ParentsInfoCardProps) {
  return (
    <div
      className={`${className} flex p-8 rounded-3xl bg-custom-cyan bg-opacity-30 my-6`}
    >
      <Text size="lg" font="rubik" weight="bold" className="block w-[343px]">
        {time}
      </Text>
      <div className="flex flex-col justify-center pl-8">
        <Text as="p" font="rubik" size="md" weight="bold">
          {competitionEvent}
        </Text>
        {details ? (
          <Text as="p" font="rubik" size="sm" weight="bold" className="mt-4">
            {details}
          </Text>
        ) : null}
        {buttons && buttons.length ? (
          <div>
            {buttons.map((text: any) => (
              <Button size="sm" variant="grey" className="mt-2 mr-2">
                {text}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
