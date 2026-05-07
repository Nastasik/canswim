"use client";

import { useMemo, useState } from "react";

type DistanceEntry = {
  id: string;
  distance: string;
  entryTime: string;
};

type StudentEntry = {
  id: string;
  fullName: string;
  birthDate: string;
  rank: string;
  distances: DistanceEntry[];
};

type ConsentState = {
  regulation: boolean;
  policy: boolean;
  personalData: boolean;
};

type RepresentativeEntry = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  school: string;
};

type TabKey = `representative:${string}` | `student:${string}`;

const PAYMENT_AMOUNT = 2300;

function createDistance(idSuffix: string): DistanceEntry {
  return {
    id: `distance-${idSuffix}`,
    distance: "",
    entryTime: "",
  };
}

function createStudent(idSuffix: string): StudentEntry {
  return {
    id: `student-${idSuffix}`,
    fullName: "",
    birthDate: "",
    rank: "",
    distances: [createDistance(`${idSuffix}-1`)],
  };
}

function createRepresentative(idSuffix: string): RepresentativeEntry {
  return {
    id: `representative-${idSuffix}`,
    fullName: "",
    email: "",
    phone: "",
    school: "",
  };
}

function isEmailValid(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function formatPhoneRu(value: string) {
  const digits = value.replace(/\D/g, "");
  let normalized = digits;

  if (normalized.startsWith("8")) {
    normalized = `7${normalized.slice(1)}`;
  }
  if (!normalized.startsWith("7")) {
    normalized = `7${normalized}`;
  }

  const limited = normalized.slice(0, 11);
  const country = limited.slice(0, 1);
  const part1 = limited.slice(1, 4);
  const part2 = limited.slice(4, 7);
  const part3 = limited.slice(7, 9);
  const part4 = limited.slice(9, 11);

  let formatted = `+${country}`;
  if (part1) {
    formatted += ` (${part1}`;
  }
  if (part1.length === 3) {
    formatted += ")";
  }
  if (part2) {
    formatted += ` ${part2}`;
  }
  if (part3) {
    formatted += `-${part3}`;
  }
  if (part4) {
    formatted += `-${part4}`;
  }

  return formatted;
}

function isPhoneValid(phone: string) {
  const digitsOnly = phone.replace(/\D/g, "");
  return digitsOnly.length === 11 && digitsOnly.startsWith("7");
}

function isRepresentativeComplete(representative: RepresentativeEntry) {
  return Boolean(
    representative.fullName.trim() &&
      representative.email.trim() &&
      isEmailValid(representative.email) &&
      representative.phone.trim() &&
      isPhoneValid(representative.phone) &&
      representative.school.trim(),
  );
}

function isStudentComplete(student: StudentEntry) {
  const profileValid =
    student.fullName.trim() && student.birthDate.trim() && student.rank.trim();
  const distancesValid =
    student.distances.length > 0 &&
    student.distances.every(
      (distance) => distance.distance.trim() && distance.entryTime.trim(),
    );

  return Boolean(profileValid && distancesValid);
}

export default function RegistrationPage() {
  const [representatives, setRepresentatives] = useState<RepresentativeEntry[]>([
    createRepresentative("1"),
  ]);
  const [students, setStudents] = useState<StudentEntry[]>([createStudent("1")]);
  const [activeTab, setActiveTab] = useState<TabKey>("representative:representative-1");
  const [consents, setConsents] = useState<ConsentState>({
    regulation: false,
    policy: false,
    personalData: false,
  });

  const updateStudent = (
    studentId: string,
    field: "fullName" | "birthDate" | "rank",
    value: string,
  ) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId ? { ...student, [field]: value } : student,
      ),
    );
  };

  const updateDistance = (
    studentId: string,
    distanceId: string,
    field: "distance" | "entryTime",
    value: string,
  ) => {
    setStudents((prev) =>
      prev.map((student) => {
        if (student.id !== studentId) {
          return student;
        }

        return {
          ...student,
          distances: student.distances.map((distance) =>
            distance.id === distanceId ? { ...distance, [field]: value } : distance,
          ),
        };
      }),
    );
  };

  const addDistance = (studentId: string) => {
    setStudents((prev) =>
      prev.map((student) => {
        if (student.id !== studentId) {
          return student;
        }

        const nextIndex = student.distances.length + 1;
        return {
          ...student,
          distances: [...student.distances, createDistance(`${studentId}-${nextIndex}`)],
        };
      }),
    );
  };

  const addStudent = () => {
    setStudents((prev) => {
      const next = createStudent(String(prev.length + 1));
      setActiveTab(`student:${next.id}`);
      return [...prev, next];
    });
  };

  const addRepresentative = () => {
    setRepresentatives((prev) => {
      const next = createRepresentative(String(prev.length + 1));
      setActiveTab(`representative:${next.id}`);
      return [...prev, next];
    });
  };

  const removeRepresentative = (representativeId: string) => {
    setRepresentatives((prev) => {
      const next = prev.filter((representative) => representative.id !== representativeId);

      if (next.length === 0) {
        const fallback = createRepresentative("1");
        setActiveTab(`representative:${fallback.id}`);
        return [fallback];
      }

      if (activeTab === `representative:${representativeId}`) {
        setActiveTab(`representative:${next[0].id}`);
      }

      return next;
    });
  };

  const removeStudent = (studentId: string) => {
    setStudents((prev) => {
      const next = prev.filter((student) => student.id !== studentId);

      if (next.length === 0) {
        const fallback = createStudent("1");
        setActiveTab(`student:${fallback.id}`);
        return [fallback];
      }

      if (activeTab === `student:${studentId}`) {
        setActiveTab(`student:${next[0].id}`);
      }

      return next;
    });
  };

  const updateRepresentative = (
    representativeId: string,
    field: "fullName" | "email" | "phone" | "school",
    value: string,
  ) => {
    setRepresentatives((prev) =>
      prev.map((representative) =>
        representative.id === representativeId
          ? { ...representative, [field]: value }
          : representative,
      ),
    );
  };

  const activeRepresentativeId = activeTab.startsWith("representative:")
    ? activeTab.replace("representative:", "")
    : null;

  const activeRepresentative = activeRepresentativeId
    ? representatives.find((representative) => representative.id === activeRepresentativeId) ??
      representatives[0]
    : null;
  const activeRepresentativeEmailInvalid = Boolean(
    activeRepresentative?.email.trim() && !isEmailValid(activeRepresentative.email),
  );
  const activeRepresentativePhoneInvalid = Boolean(
    activeRepresentative?.phone.trim() && !isPhoneValid(activeRepresentative.phone),
  );

  const activeStudentId = activeTab.startsWith("student:")
    ? activeTab.replace("student:", "")
    : null;

  const activeStudent = activeStudentId
    ? students.find((student) => student.id === activeStudentId) ?? students[0]
    : null;

  const minuteOptions = useMemo(() => Array.from({ length: 60 }, (_, i) => i), []);

  const isFormValid = useMemo(() => {
    const representativeValid =
      representatives.length > 0 &&
      representatives.every((representative) => isRepresentativeComplete(representative));

    const studentsValid = students.every((student) => isStudentComplete(student));

    const consentsValid =
      consents.regulation && consents.policy && consents.personalData;

    return Boolean(representativeValid && studentsValid && consentsValid);
  }, [consents, representatives, students]);

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col items-stretch gap-8 overflow-hidden px-4 py-6 sm:px-6 sm:py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[42%]"
      />

      <section className="w-full rounded-xl border border-sky-200 bg-white p-4 text-slate-900 shadow-sm backdrop-blur-[1px] sm:rounded-2xl sm:p-6">
        <h1 className="text-center text-xl font-semibold text-sky-900 sm:text-2xl">
          Топ соревнования для самых быстрых плавцов
        </h1>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {representatives.map((representative, index) => (
            <div key={representative.id} className="relative">
              <button
                type="button"
                onClick={() => setActiveTab(`representative:${representative.id}`)}
                className={[
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition",
                  activeTab === `representative:${representative.id}`
                    ? "border-sky-500 bg-sky-500 text-white"
                    : "border-sky-300 bg-white text-sky-800 hover:bg-sky-100",
                ].join(" ")}
              >
                <span
                  className={[
                    "h-2.5 w-2.5 rounded-full",
                    isRepresentativeComplete(representative)
                      ? "bg-emerald-500"
                      : "bg-red-500",
                  ].join(" ")}
                />
                <span>Представитель {index + 1}</span>
              </button>
              <button
                type="button"
                onClick={() => removeRepresentative(representative.id)}
                className="absolute -right-1 -top-2.5 z-10 h-5 w-5 rounded-full border border-sky-300 bg-white text-xs font-semibold leading-none text-sky-800 hover:bg-sky-100"
                aria-label={`Удалить представителя ${index + 1}`}
              >
                ×
              </button>
            </div>
          ))}

          {students.map((student, index) => (
            <div key={student.id} className="relative">
              <button
                type="button"
                onClick={() => setActiveTab(`student:${student.id}`)}
                className={[
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition",
                  activeTab === `student:${student.id}`
                    ? "border-sky-500 bg-sky-500 text-white"
                    : "border-sky-300 bg-white text-sky-800 hover:bg-sky-100",
                ].join(" ")}
              >
                <span
                  className={[
                    "h-2.5 w-2.5 rounded-full",
                    isStudentComplete(student) ? "bg-emerald-500" : "bg-red-500",
                  ].join(" ")}
                />
                <span>Пловец {index + 1}</span>
              </button>
              <button
                type="button"
                onClick={() => removeStudent(student.id)}
                className="absolute -right-1 -top-2.5 z-10 h-5 w-5 rounded-full border border-sky-300 bg-white text-xs font-semibold leading-none text-sky-800 hover:bg-sky-100"
                aria-label={`Удалить пловца ${index + 1}`}
              >
                ×
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={addStudent}
            className="rounded-full border border-sky-300 bg-white px-4 py-2 text-sm font-medium text-sky-800 transition hover:bg-sky-100"
          >
            + Пловца
          </button>
          <button
            type="button"
            onClick={addRepresentative}
            className="rounded-full border border-sky-300 bg-white px-4 py-2 text-sm font-medium text-sky-800 transition hover:bg-sky-100"
          >
            + Представителя
          </button>
        </div>

        <form className="mt-6 space-y-6 sm:space-y-8">
          {activeTab.startsWith("representative:") && activeRepresentative && (
            <fieldset className="space-y-4">
              <legend className="text-base font-medium sm:text-lg">Представитель</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 sm:col-span-2">
                  <span className="text-sm text-slate-700">Фамилия Имя Отчество</span>
                  <input
                    type="text"
                    value={activeRepresentative.fullName}
                    onChange={(e) =>
                      updateRepresentative(
                        activeRepresentative.id,
                        "fullName",
                        e.target.value,
                      )
                    }
                    className="rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-300 transition focus:ring-2"
                    placeholder="Иванова Анна Сергеевна"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-sm text-slate-700">Почта</span>
                  <input
                    type="email"
                    value={activeRepresentative.email}
                    onChange={(e) =>
                      updateRepresentative(activeRepresentative.id, "email", e.target.value)
                    }
                    className={[
                      "rounded-lg bg-white px-3 py-2 outline-none transition focus:ring-2",
                      activeRepresentativeEmailInvalid
                        ? "border border-red-400 ring-red-200 focus:ring-red-300"
                        : "border border-sky-200 ring-sky-300",
                    ].join(" ")}
                    placeholder="name@email.com"
                  />
                  {activeRepresentativeEmailInvalid && (
                    <span className="text-xs text-red-600">
                      Введите корректный email (например, name@email.com)
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-sm text-slate-700">Телефон</span>
                  <input
                    type="tel"
                    value={activeRepresentative.phone}
                    onChange={(e) =>
                      updateRepresentative(
                        activeRepresentative.id,
                        "phone",
                        formatPhoneRu(e.target.value),
                      )
                    }
                    className={[
                      "rounded-lg bg-white px-3 py-2 outline-none transition focus:ring-2",
                      activeRepresentativePhoneInvalid
                        ? "border border-red-400 ring-red-200 focus:ring-red-300"
                        : "border border-sky-200 ring-sky-300",
                    ].join(" ")}
                    placeholder="+7 (900) 000-00-00"
                  />
                  {activeRepresentativePhoneInvalid && (
                    <span className="text-xs text-red-600">
                      Введите корректный номер телефона в формате +7 (900) 000-00-00
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1 sm:col-span-2">
                  <span className="text-sm text-slate-700">Школа</span>
                  <input
                    type="text"
                    value={activeRepresentative.school}
                    onChange={(e) =>
                      updateRepresentative(activeRepresentative.id, "school", e.target.value)
                    }
                    list="school-options"
                    className="rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-300 transition focus:ring-2"
                    placeholder="Название школы"
                  />
                  <datalist id="school-options">
                    <option value="spn" />
                  </datalist>
                </label>
              </div>
            </fieldset>
          )}

          {activeTab.startsWith("student:") && activeStudent && (
            <fieldset className="space-y-5">
              <legend className="text-base font-medium sm:text-lg">
                Пловец
              </legend>

              <div className="space-y-4 py-3 sm:py-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1 sm:col-span-2">
                    <span className="text-sm text-slate-700">Фамилия Имя Отчество</span>
                    <input
                      type="text"
                      value={activeStudent.fullName}
                      onChange={(e) =>
                        updateStudent(activeStudent.id, "fullName", e.target.value)
                      }
                      className="rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-300 transition focus:ring-2"
                      placeholder="Петров Иван Олегович"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="text-sm text-slate-700">Дата рождения</span>
                    <input
                      type="date"
                      value={activeStudent.birthDate}
                      onChange={(e) =>
                        updateStudent(activeStudent.id, "birthDate", e.target.value)
                      }
                      className="rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-300 transition focus:ring-2"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="text-sm text-slate-700">Разряд</span>
                    <select
                      value={activeStudent.rank}
                      onChange={(e) => updateStudent(activeStudent.id, "rank", e.target.value)}
                      className="rounded-lg border border-sky-200 bg-white px-3 py-2 pr-10 outline-none ring-sky-300 transition focus:ring-2"
                    >
                      <option value="">Выберите разряд</option>
                      <option value="||| (ю)">||| (ю)</option>
                      <option value="|| (ю)">|| (ю)</option>
                      <option value="| (ю)">| (ю)</option>
                      <option value="|||">|||</option>
                      <option value="||">||</option>
                      <option value="|">|</option>
                      <option value="КМС">КМС</option>
                      <option value="МС">МС</option>
                      <option value="МСМК">МСМК</option>
                    </select>
                  </label>
                </div>

                <div className="mt-12 mb-6 space-y-3">
                  {activeStudent.distances.map((distance, distanceIndex) => (
                    <div key={distance.id} className="grid gap-4 sm:grid-cols-2">
                      <label className="flex flex-col gap-1">
                        <span className="text-sm text-slate-700">
                          Дистанция {distanceIndex + 1}
                        </span>
                        <select
                          value={distance.distance}
                          onChange={(e) =>
                            updateDistance(
                              activeStudent.id,
                              distance.id,
                              "distance",
                              e.target.value,
                            )
                          }
                          className="rounded-lg border border-sky-200 bg-white px-3 py-2 pr-10 outline-none ring-sky-300 transition focus:ring-2"
                        >
                          <option value="">Выберите дистанцию</option>
                          <option value="100м в/с">100м в/с</option>
                          <option value="50м в/с">50м в/с</option>
                        </select>
                      </label>

                      <label className="flex flex-col gap-1">
                        <span className="text-sm text-slate-700">Заявочное время</span>
                        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-lg">
                          <select
                            value={(distance.entryTime.split(":")[0] ?? "00").padStart(2, "0")}
                            onChange={(e) =>
                              updateDistance(
                                activeStudent.id,
                                distance.id,
                                "entryTime",
                                `${e.target.value}:${(distance.entryTime.split(":")[1] ?? "00").padStart(2, "0")}`,
                              )
                            }
                            className="rounded-lg border border-sky-200 bg-white px-2 py-2 pr-8 text-center outline-none ring-sky-300 focus:ring-2"
                          >
                            {minuteOptions.map((value) => (
                              <option key={value} value={String(value).padStart(2, "0")}>
                                {String(value).padStart(2, "0")}
                              </option>
                            ))}
                          </select>
                          <span className="text-lg font-semibold text-sky-900">:</span>
                          <select
                            value={(distance.entryTime.split(":")[1] ?? "00").padStart(2, "0")}
                            onChange={(e) =>
                              updateDistance(
                                activeStudent.id,
                                distance.id,
                                "entryTime",
                                `${(distance.entryTime.split(":")[0] ?? "00").padStart(2, "0")}:${e.target.value}`,
                              )
                            }
                            className="rounded-lg border border-sky-200 bg-white px-2 py-2 pr-8 text-center outline-none ring-sky-300 focus:ring-2"
                          >
                            {minuteOptions.map((value) => (
                              <option key={value} value={String(value).padStart(2, "0")}>
                                {String(value).padStart(2, "0")}
                              </option>
                            ))}
                          </select>
                        </div>
                      </label>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => addDistance(activeStudent.id)}
                    className="w-full rounded-lg border border-sky-300 bg-white px-3 py-2 text-sm font-medium text-sky-800 hover:bg-sky-100 sm:w-auto"
                  >
                    Добавить еще дистанцию
                  </button>
                </div>
              </div>
            </fieldset>
          )}

          <fieldset className="space-y-3">
            <legend className="text-base font-medium sm:text-lg">Подтверждения</legend>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={consents.regulation}
                onChange={(e) =>
                  setConsents((prev) => ({ ...prev, regulation: e.target.checked }))
                }
                className="mt-0.5 h-5 w-5 accent-sky-500 sm:mt-1 sm:h-4 sm:w-4"
              />
              <span>Ознакомлена с регламентом</span>
            </label>

            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={consents.policy}
                onChange={(e) =>
                  setConsents((prev) => ({ ...prev, policy: e.target.checked }))
                }
                className="mt-0.5 h-5 w-5 accent-sky-500 sm:mt-1 sm:h-4 sm:w-4"
              />
              <span>Ознакомлена с положением</span>
            </label>

            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={consents.personalData}
                onChange={(e) =>
                  setConsents((prev) => ({ ...prev, personalData: e.target.checked }))
                }
                className="mt-0.5 h-5 w-5 accent-sky-500 sm:mt-1 sm:h-4 sm:w-4"
              />
              <span>Согласие на обработку данных</span>
            </label>
          </fieldset>

          <div className="space-y-3 pt-6 text-center">
            <button
              type="button"
              disabled={!isFormValid}
              className="mx-auto block w-full rounded-lg bg-amber-300 px-5 py-2.5 font-medium text-amber-950 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              Оплатить
            </button>
            <p className="text-slate-600">Сумма к оплате: {PAYMENT_AMOUNT} руб.</p>
          </div>
        </form>
      </section>
    </main>
  );
}
