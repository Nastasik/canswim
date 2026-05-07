import * as React from "react";

type RunningStringProps = {
    text: string;
};

export function RunningString({
  text,
}: RunningStringProps) {
  return (
    <div className="relative flex overflow-hidden text-white" >
        <div className="animate-ticker3 flex min-w-full p-3 shrink-0 items-center justify-around gap-10 bg-gradient-to-b from-red-300 to-red-500">
            <span className="text-2xl font-bold">🚀 {text}</span>
        </div>
        <div className="animate-ticker3 flex min-w-full p-3 shrink-0 items-center justify-around gap-10 bg-gradient-to-b from-red-300 to-red-500">
            <span className="text-2xl font-bold">🚀 {text}</span>
        </div>
    </div>
  );
}
