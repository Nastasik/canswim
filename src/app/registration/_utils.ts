import {
  type DistanceEntry,
  type RepresentativeEntry,
  type StudentEntry,
} from "./_types";

export function createDistance(idSuffix: string): DistanceEntry {
  return {
    id: `distance-${idSuffix}`,
    distance: "",
    entryTime: "",
  };
}

export function createStudent(idSuffix: string): StudentEntry {
  return {
    id: `student-${idSuffix}`,
    fullName: "",
    birthDate: "",
    rank: "",
    distances: [createDistance(`${idSuffix}-1`)],
  };
}

export function createRepresentative(idSuffix: string): RepresentativeEntry {
  return {
    id: `representative-${idSuffix}`,
    fullName: "",
    email: "",
    phone: "",
    school: "",
  };
}

export function isEmailValid(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function formatPhoneRu(value: string) {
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

export function isPhoneValid(phone: string) {
  const digitsOnly = phone.replace(/\D/g, "");
  return digitsOnly.length === 11 && digitsOnly.startsWith("7");
}

export function isRepresentativeComplete(representative: RepresentativeEntry) {
  return Boolean(
    representative.fullName.trim() &&
      representative.email.trim() &&
      isEmailValid(representative.email) &&
      representative.phone.trim() &&
      isPhoneValid(representative.phone) &&
      representative.school.trim(),
  );
}

export function isStudentComplete(student: StudentEntry) {
  const profileValid =
    student.fullName.trim() && student.birthDate.trim() && student.rank.trim();
  const distancesValid =
    student.distances.length > 0 &&
    student.distances.every(
      (distance) => distance.distance.trim() && distance.entryTime.trim(),
    );

  return Boolean(profileValid && distancesValid);
}
