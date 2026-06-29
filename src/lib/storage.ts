const ANSWERS_KEY = "prdAnswers";
const ORGAN_KEY = "selectedOrgan";

export function saveAnswers(answers: Record<string, string>): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
  }
}

export function loadAnswers(): Record<string, string> {
  if (typeof window !== "undefined") {
    const data = localStorage.getItem(ANSWERS_KEY);
    try {
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  }
  return {};
}

export function saveOrgan(id: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(ORGAN_KEY, id);
  }
}

export function loadOrgan(): string {
  if (typeof window !== "undefined") {
    return localStorage.getItem(ORGAN_KEY) || "";
  }
  return "";
}

export function clearAll(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(ANSWERS_KEY);
    localStorage.removeItem(ORGAN_KEY);
  }
}
