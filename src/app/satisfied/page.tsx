"use client";

import { Fragment } from "react";
import Image from "next/image"; 
export default function RegistrationPage() {
   
  return (
    <Fragment>
      
       <header className="flex items-center justify-between py-2">
          <div className="flex items-start gap-3 mx-auto min-w-[56rem] px-4 sm:px-6">
      
            <span className="text-lg font-semibold tracking-wide text-sky-900">
              canswim
            </span>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-700">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
              >
                <path d="M12 2C8.9 6.2 6 9.2 6 13.1A6 6 0 0 0 12 19a6 6 0 0 0 6-5.9C18 9.2 15.1 6.2 12 2Z" />
              </svg>
            </div>
          </div>
        </header> 

      <section className="mx-auto max-w-4xl rounded-xl p-4 text-slate-900 sm:p-6">
            <div className="pb-6">
                <h1
                    className="max-w-[600px] mt-6 mx-auto text-center text-[64px] leading-none text-[#4054B2]"
                    style={{ fontFamily: "'Rubik One', sans-serif" }}
                >
                    Турнир<br/>по плаванью<br/>SPN 
                </h1>
                <h2 className="mt-6 mb-2 text-center text-lg font-bold text-[#4054B2]">
                    Участвуй в здоровом будущем
                </h2>
            </div>
            <div className="pt-6 pb-6">
                <h3 className="font-bold text-[32px] text-[#4054B2] pb-3" >Вы успешно зарегистрированы!</h3>
                <p>
                    Ждём тебя 25 мая с 11:00 до 23:00 мск<br/>в Химках: спортивный комплекс "Родина",  
Химки, Московская область, ул. Чкалова, 4а.
                </p>
            </div>
             <div className="pt-6 pb-6">
                <h3 className="font-bold text-[32px] text-[#4054B2] pb-3">С собой:</h3>
                <div className="pb-6">
                    <h4 className="font-bold text-[24px] text-[#4054B2] pb-2">
                        С собой иметь документы:
                    </h4>
                    <ol  className="pb-1 pt-2 list-decimal list-inside">
                        <li>Копия свидетельства о рождении</li>
                        <li>Мед. допуск (где прописан допуск на соревнования по плаванию)</li>
                        <li>Спортивная страховка</li> 
                    </ol>
                </div>
                <div className="pb-6">
                    <h4 className="font-bold text-[24px] text-[#4054B2] pb-2">
                        Пловцу с собой:
                    </h4>
                    <ol className="pb-1 pt-2 list-decimal list-inside">
                        <li>Сланцы</li>
                        <li>2шт (плавки/купальник/гиброкостюм)</li>
                        <li>Очки</li>
                        <li>Шапочка</li> 
                        <li>Полотенце или два, одно для ног</li>
                        <li>Сланцы</li>
                        <li>Сухая одежда, чтобы ребенок переоделся и был в тепле после разминки перед заплывом<br/>(кофта с молнее на груди, штаны, теплые носочки)</li> 
                    </ol>
                </div>
                <div className="pb-6 ">
                    <h4 className="font-bold text-[24px] text-[#4054B2] pb-2">
                        Представителю с собой:
                    </h4>
                    <ol className="pb-1 pt-2 list-decimal list-inside">
                        <li>Сланцы или бохилы</li> 
                    </ol>
                </div>
            </div>

      </section>

     <div className="relative z-10 mx-auto -mb-18 max-w-4xl">
        <Image
          src="/assets/swimmer.png"
          alt="Плавательный бассейн"
          width={1280}
          height={500}
          className="w-full object-cover"
          priority
        />
      </div>

      <footer className="-mt-36 bg-gradient-to-b from-[#62FFE0] to-[#4054B2] min-h-[360px]">
 
      </footer>
    </Fragment>
  );
}
