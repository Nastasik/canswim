"use client";

import { Fragment, useMemo, useState } from "react";
import Image from "next/image";
import { PAYMENT_AMOUNT } from "./_constants";
import { ConsentsSection } from "./_components/ConsentsSection";
import { EntityTabs } from "./_components/EntityTabs";
import { PaymentSection } from "./_components/PaymentSection";
import { RepresentativeForm } from "./_components/RepresentativeForm";
import { StudentForm } from "./_components/StudentForm";
import {
  createDistance,
  createRepresentative,
  createStudent,
  isRepresentativeComplete,
  isStudentComplete,
} from "./_utils";
import {
  type ConsentState,
  type RepresentativeEntry,
  type StudentEntry,
  type TabKey,
} from "./_types";

export default function RegistrationPage() {
  const [representatives, setRepresentatives] = useState<RepresentativeEntry[]>(
    [createRepresentative("1")]
  );
  const [students, setStudents] = useState<StudentEntry[]>([
    createStudent("1"),
  ]);
  const [activeTab, setActiveTab] = useState<TabKey>(
    "representative:representative-1"
  );
  const [consents, setConsents] = useState<ConsentState>({
    regulation: false,
    policy: false,
    personalData: false,
  });

  const updateStudent = (
    studentId: string,
    field: "fullName" | "birthDate" | "rank",
    value: string
  ) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId ? { ...student, [field]: value } : student
      )
    );
  };

  const updateDistance = (
    studentId: string,
    distanceId: string,
    field: "distance" | "entryTime",
    value: string
  ) => {
    setStudents((prev) =>
      prev.map((student) => {
        if (student.id !== studentId) {
          return student;
        }

        return {
          ...student,
          distances: student.distances.map((distance) =>
            distance.id === distanceId
              ? { ...distance, [field]: value }
              : distance
          ),
        };
      })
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
          distances: [
            ...student.distances,
            createDistance(`${studentId}-${nextIndex}`),
          ],
        };
      })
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
      const next = prev.filter(
        (representative) => representative.id !== representativeId
      );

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
    value: string
  ) => {
    setRepresentatives((prev) =>
      prev.map((representative) =>
        representative.id === representativeId
          ? { ...representative, [field]: value }
          : representative
      )
    );
  };

  const activeRepresentativeId = activeTab.startsWith("representative:")
    ? activeTab.replace("representative:", "")
    : null;

  const activeRepresentative = activeRepresentativeId
    ? (representatives.find(
        (representative) => representative.id === activeRepresentativeId
      ) ?? representatives[0])
    : null;

  const activeStudentId = activeTab.startsWith("student:")
    ? activeTab.replace("student:", "")
    : null;

  const activeStudent = activeStudentId
    ? (students.find((student) => student.id === activeStudentId) ??
      students[0])
    : null;

  const minuteOptions = useMemo(
    () => Array.from({ length: 60 }, (_, i) => i),
    []
  );

  const isFormValid = useMemo(() => {
    const representativeValid =
      representatives.length > 0 &&
      representatives.every((representative) =>
        isRepresentativeComplete(representative)
      );

    const studentsValid = students.every((student) =>
      isStudentComplete(student)
    );

    const consentsValid =
      consents.regulation && consents.policy && consents.personalData;

    return Boolean(representativeValid && studentsValid && consentsValid);
  }, [consents, representatives, students]);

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
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-3xl"
      /> */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[42%] bg-gradient-to-b from-[#62FFE0] to-[#4054B2]"
      /> */}

      <section className="mx-auto max-w-4xl rounded-xl p-4 text-slate-900 sm:p-6">
        <div className="pb-6">
          <h1
            className="max-w-[600px] mt-6 mx-auto text-center text-[64px] leading-none text-[#4054B2]"
            style={{ fontFamily: "'Rubik One', sans-serif" }}
          >
            Турнир
            <br />
            по плаванью
            <br />
            SPN
          </h1>
          <h2 className="mt-6 mb-2 text-center text-lg font-bold text-[#4054B2]">
            Участвуй в здоровом будущем
          </h2>
        </div>

        <EntityTabs
          representatives={representatives}
          students={students}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onRemoveRepresentative={removeRepresentative}
          onRemoveStudent={removeStudent}
          onAddStudent={addStudent}
          onAddRepresentative={addRepresentative}
          isRepresentativeComplete={isRepresentativeComplete}
          isStudentComplete={isStudentComplete}
        />

        <form className="my-6 space-y-6 sm:space-y-8">
          {activeTab.startsWith("representative:") && activeRepresentative && (
            <RepresentativeForm
              representative={activeRepresentative}
              onUpdate={updateRepresentative}
            />
          )}

          {activeTab.startsWith("student:") && activeStudent && (
            <StudentForm
              student={activeStudent}
              minuteOptions={minuteOptions}
              onUpdateStudent={updateStudent}
              onUpdateDistance={updateDistance}
              onAddDistance={addDistance}
            />
          )}

          <ConsentsSection consents={consents} onChange={setConsents} />
          <PaymentSection amount={PAYMENT_AMOUNT} isFormValid={isFormValid} />
        </form>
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

      <footer className="-mt-36 bg-gradient-to-b from-[#62FFE0] to-[#4054B2] min-h-[360px]"></footer>
    </Fragment>
  );
}
