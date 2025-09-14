import { useEffect, useState } from "react";
import type { DiaryEntry } from "./types";
import { getAllDiaries } from "./services/DiaryService"; // make sure file is diaryService.ts
import DiaryList from "./components/DiaryList";
import DiaryForm from "./components/DiaryFrom";
import "./App.css";

function App() {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);

  useEffect(() => {
    getAllDiaries().then((data) => setDiaries(data));
  }, []);

  const addDiary = (entry: DiaryEntry) => {
    setDiaries((prev) => [...prev, entry]);
  };

  return (
    <div>
      <h1>Flight Diaries</h1>
      <DiaryForm onAdd={addDiary} />
      <DiaryList diaries={diaries} />
    </div>
  );
}

export default App;
