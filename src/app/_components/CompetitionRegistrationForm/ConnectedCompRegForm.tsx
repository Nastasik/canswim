"use client";
import { useCreateCompetition } from "@/hooks/createCompetitionApi";
import { useCompetitionsStore } from "@/store/competitions";
import React, { memo, useCallback } from "react";
import { CompetitionRegistrationForm } from "./CompetitionRegistrationForm";

type CompetitionRegFormProps = React.FormHTMLAttributes<HTMLFormElement> & {
  [key: string]: any;
};

export const ConnectedCompRegForm = memo(({}: CompetitionRegFormProps) => {
  console.log("ConCompetitionRegistrationForm");
  const {
    place,
    adress,
    date,
    minAge,
    maxAge,
    changePlace,
    changeAdress,
    changeDate,
    changeMinAge,
    changeMaxAge,
  } = useCompetitionsStore();
  const { mutate, isPending } = useCreateCompetition();

  const handleChangePlace = useCallback(
    ({ target }: any) => changePlace(target.value),
    []
  );
  const handleChangeDate = useCallback(
    ({ target }: any) => changeDate(target.value),
    []
  );
  const handleChangeMinAge = useCallback(
    ({ target }: any) => changeMinAge(target.value),
    []
  );
  const handleChangeMaxAge = useCallback(
    ({ target }: any) => changeMaxAge(target.value),
    []
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();

      console.log(date, "date!!!@@");
      // Передаем данные из Zustand прямо в мутацию React Query
      mutate({ place, date, age: `${minAge} - ${maxAge} лет` });
    },
    [place, date, minAge, maxAge]
  );

  return (
    <CompetitionRegistrationForm
      place={place}
      date={date}
      ageMin={minAge}
      ageMax={maxAge}
      isPending={isPending}
      onSubmit={handleSubmit}
      onChangePlace={handleChangePlace}
      onChangeDate={handleChangeDate}
      onChangeAgeMin={handleChangeMinAge}
      onChangeAgeMax={handleChangeMaxAge}
    />
  );
});
