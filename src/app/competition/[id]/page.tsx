"use client";

import { useQuery } from "@tanstack/react-query";
import { Button } from "@/_components/Button";
import { DataTable, type DataTableColumn } from "@/_components/DataTable";
import { useCounterStore } from "@/store/counter";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { DistanceCard } from "@/_components/DistanceCard";
import { InfoCard } from "@/_components/InfoCard";
import { CustomSection } from "@/_layouts/CustomSection";
import { SWIMS_INFO } from "./_constants";
import { ParentsInfoCard } from "@/_components/ParentsInfoCard";


async function fakeFetchGreeting() {
  await new Promise((r) => setTimeout(r, 350));
  return { message: "Привет! React Query работает." };
}

type UserRow = {
  id: string;
  place: string;
  date: string;
  age: string;
  status: "active" | "invited";
};
type SearchParamsProps = {
  searchParams : {
  place: string;
  date: string;
  age: string;
}}

const DISTANCES = [
  {
    swimmingStyle: "Дельфин",
    swimmingDistances: ["50 м", "100 м"]
  }, {
    swimmingStyle: "Спина",
    swimmingDistances: ["50 м", "100 м"]
  }, {
    swimmingStyle: "Брасс",
    swimmingDistances: ["50 м", "100 м"]
  }, {
    swimmingStyle: "Вольный",
    swimmingDistances: ["50 м", "100 м"]
  }, {
    swimmingStyle: "Комплекс",
    swimmingDistances: ["50 м", "100 м"]
  },
]
export default function CompetitionPage({ searchParams }: SearchParamsProps) {
  // const { count, inc, dec, reset } = useCounterStore();

const {place, age, date} = searchParams;
  // const greeting = useQuery({
  //   queryKey: ["greeting"],
  //   queryFn: fakeFetchGreeting,
  // });

  // const [page, setPage] = useState(1);

  return (
    <>
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-6 px-6 py-12">
  
      <CustomSection direction = "row">
        <div className="flex flex-col justify-between mr-2">
          <InfoCard title="Место проведения:" text={place} />
          <InfoCard title="Дата проведения:" text={date} />
          <InfoCard title="Возраст участников:" text={age} />
        </div>
        <div className="flex items-end justify-end flex-col">
          <Button className="mr-6" variant="primary"  onClick={() => false}>
            Регламент
          </Button>
          <Button className="mr-6 mt-2" variant="primary" onClick={() => false}>
            Зарегистрировать ребенка
          </Button>
          <Button className="mr-6 mt-2" variant="primary" onClick={() => false}>
            Рейтинг результатов участников
          </Button>
          <Button className="mr-6 mt-2" variant="primary" onClick={() => false}>
            Смотреть результаты
          </Button>
        </div>
      </CustomSection>

      <CustomSection title="Дистанции">
        <div className="flex justify-between">
          {DISTANCES.map(({swimmingStyle, swimmingDistances}) => <DistanceCard swimmingStyle={swimmingStyle} swimmingDistances={swimmingDistances}/> )}
        </div>
      </CustomSection>
      <CustomSection title="Программа соревнований">
        {SWIMS_INFO.map(({title, infoForParents, infoForParticipant, part1Title, part2Title}) => <ParentsInfoCard title={title} part1Title={part1Title} part2Title={part2Title} infoForParents={infoForParents} infoForParticipant={infoForParticipant}/> )}
      </CustomSection>
      <CustomSection title="Нагрождение">
      </CustomSection>
    </main>
    </>
  );
}

