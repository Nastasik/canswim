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
import { CONTACTS_DATA, PRIZE_FUND_TEXT, SOCIAL_NETWORKS_TEXT, SWIMMING_SHEDULE_TEXT, SWIMS_INFO } from "./_constants";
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
    <main className="mx-auto flex min-h-screen flex-col">
      <CustomSection direction = "row" className="bg-[url('../../public/assets/swimmer.png')]">
        <div className="flex flex-col justify-between mr-2">
          <InfoCard title="Место проведения:" text={place} />
          <InfoCard title="Дата проведения:" text={date} />
          <InfoCard title="Возраст участников:" text={age} />
          <InfoCard title="Стоимость участия:" text="3200руб" />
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
      <CustomSection title="Дистанции" className="bg-gradient-to-b from-sky-300 via-sky-500 to-sky-900">
        <div className="flex justify-between">
          {DISTANCES.map(({swimmingStyle, swimmingDistances}) => <DistanceCard key={swimmingStyle} swimmingStyle={swimmingStyle} swimmingDistances={swimmingDistances}/> )}
        </div>
      </CustomSection>
      <CustomSection title="Программа соревнований" className="bg-[url('../../public/assets/swimming_pool.png')]">
        {SWIMS_INFO.map(({title, infoForParents, infoForParticipant, part1Title, part2Title}, index) => <ParentsInfoCard key={index} title={title} part1Title={part1Title} part2Title={part2Title} infoForParents={infoForParents} infoForParticipant={infoForParticipant}/> )}
      </CustomSection>
      <CustomSection className="bg-gradient-to-b from-black to-stone-900">
        {SOCIAL_NETWORKS_TEXT}
      </CustomSection>
      <CustomSection title="Расписание заплывов" className="bg-gradient-to-b from-orange-500 to-orange-700">
        <InfoCard text={SWIMMING_SHEDULE_TEXT} textPosition="center"/>
      </CustomSection>
      <CustomSection title="Призовой фонд" direction="row" className="bg-[url('../../public/assets/prize.png')]">
        {PRIZE_FUND_TEXT.map(({ title, text }) => <InfoCard key={title} text={text} title={title} textPosition="center" /> )}
      </CustomSection>
      <CustomSection title="Контакты" direction="row">
        <div className="flex flex-col justify-between mr-2">
          {CONTACTS_DATA.map(({title, text}) => <InfoCard key={title} text={text} title={title} /> )}
        </div>
        <div>Карта</div>
      </CustomSection>
      <Button className="mr-6" onClick={() => false}>
          Часто задаваемые вопросы
      </Button>
      <Button className="mr-6" onClick={() => false}>
            Политика конфидициальности
      </Button>
    </main>
    </>
  );
}

