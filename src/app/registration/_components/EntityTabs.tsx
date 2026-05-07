import {
  type RepresentativeEntry,
  type StudentEntry,
  type TabKey,
} from "../_types";

type EntityTabsProps = {
  representatives: RepresentativeEntry[];
  students: StudentEntry[];
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  onRemoveRepresentative: (id: string) => void;
  onRemoveStudent: (id: string) => void;
  onAddStudent: () => void;
  onAddRepresentative: () => void;
  isRepresentativeComplete: (representative: RepresentativeEntry) => boolean;
  isStudentComplete: (student: StudentEntry) => boolean;
};

export function EntityTabs({
  representatives,
  students,
  activeTab,
  onTabChange,
  onRemoveRepresentative,
  onRemoveStudent,
  onAddStudent,
  onAddRepresentative,
  isRepresentativeComplete,
  isStudentComplete,
}: EntityTabsProps) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
      {representatives.map((representative, index) => (
        <div key={representative.id} className="relative">
          <button
            type="button"
            onClick={() => onTabChange(`representative:${representative.id}`)}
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
            onClick={() => onRemoveRepresentative(representative.id)}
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
            onClick={() => onTabChange(`student:${student.id}`)}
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
            onClick={() => onRemoveStudent(student.id)}
            className="absolute -right-1 -top-2.5 z-10 h-5 w-5 rounded-full border border-sky-300 bg-white text-xs font-semibold leading-none text-sky-800 hover:bg-sky-100"
            aria-label={`Удалить пловца ${index + 1}`}
          >
            ×
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={onAddStudent}
        className="rounded-full border border-sky-300 bg-white px-4 py-2 text-sm font-medium text-sky-800 transition hover:bg-sky-100"
      >
        + Пловца
      </button>
      <button
        type="button"
        onClick={onAddRepresentative}
        className="rounded-full border border-sky-300 bg-white px-4 py-2 text-sm font-medium text-sky-800 transition hover:bg-sky-100"
      >
        + Представителя
      </button>
    </div>
  );
}
