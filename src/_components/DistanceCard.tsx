import * as React from "react";
import { Button } from "./Button";

type DistanceCardProps = {
  swimmingDistances: string[];
  imgSRC?: string;
  swimmingStyle?: string;
  className?: string;
  onClick?: () => void;
};

export function DistanceCard({
  className = "",
  imgSRC = "md",
  swimmingStyle = "Дельфин",
  swimmingDistances = ["50 метров", "100 метров"],
  onClick = () => false,
}: DistanceCardProps) {
  const base =
    "rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="p-2">
      {imgSRC ? (
        <div>
          <img src={imgSRC} alt="" />
        </div>
      ) : null}
      <div>
        <p>{swimmingStyle}</p>
        <div className="flex text-xs">
          {swimmingDistances.map((tag) => (
            <Button
              key={tag}
              size="sm"
              className="mr-2"
              variant="outline-dark"
              onClick={onClick}
            >
              {tag}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
