import type { DiaryEntry, NewDiaryEntry } from "../types";

const baseUrl = "http://localhost:3002/api/diaries";


export const getAllDiaries = async (): Promise<DiaryEntry[]> => {
  const res = await fetch(baseUrl);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to fetch diaries");
  }
  return (await res.json()) as DiaryEntry[];
};

export const createDiary = async (entry: NewDiaryEntry): Promise<DiaryEntry> => {
  const res = await fetch(baseUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to create diary");
  }
  return (await res.json()) as DiaryEntry;
};



