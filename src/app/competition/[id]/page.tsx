"use client";

import { useQuery } from "@tanstack/react-query";
import { Button } from "@/_components/Button";
import { DataTable, type DataTableColumn } from "@/_components/DataTable";
import { useCounterStore } from "@/store/counter";
import { useEffect, useState } from "react";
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
  const [isLoading, setIsLoading] = useState(true)
useEffect(() => {
fetch('http://localhost:5000/api/users', {
  headers: {
    "Content-Type": "application/json"
  },
  method: "POST",
  body: JSON.stringify({
name: 'fyfi', email: "hfhfhfj@mail.ru"
  })
})
      .then(res => res.json())
      .then(res => console.log(res, 'res'))
}, [])
  // const [page, setPage] = useState(1);

  return (
    <>
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-6 px-6 py-12">
      <CustomSection direction = "row">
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
      <CustomSection title="Дистанции">
        <div className="flex justify-between">
          {DISTANCES.map(({swimmingStyle, swimmingDistances}) => <DistanceCard swimmingStyle={swimmingStyle} swimmingDistances={swimmingDistances}/> )}
        </div>
      </CustomSection>
      <CustomSection title="Программа соревнований">
        {SWIMS_INFO.map(({title, infoForParents, infoForParticipant, part1Title, part2Title}) => <ParentsInfoCard title={title} part1Title={part1Title} part2Title={part2Title} infoForParents={infoForParents} infoForParticipant={infoForParticipant}/> )}
      </CustomSection>
      <CustomSection>
        {SOCIAL_NETWORKS_TEXT}
      </CustomSection>
      <CustomSection title="Расписание заплывов">
        <InfoCard text={SWIMMING_SHEDULE_TEXT} textPosition="center"/>
      </CustomSection>
      <CustomSection title="Призовой фонд" direction="row">
        {PRIZE_FUND_TEXT.map(({ title, text }) => <InfoCard text={text} title={title} textPosition="center" /> )}
      </CustomSection>
      <CustomSection title="Контакты" direction="row">
        <div className="flex flex-col justify-between mr-2">
          {CONTACTS_DATA.map(({title, text}) => <InfoCard text={text} title={title} /> )}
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

