import { useState } from "react";
import type { Weather, Visibility, NewDiaryEntry } from "../types";
import { createDiary} from "../services/DiaryService"; 
import axios from "axios";

interface Props {
  onAdd: (entry: NewDiaryEntry) => void;
}

const DiaryForm = ({ onAdd }: Props) => {
  const [date, setDate] = useState("");
  const [weather, setWeather] = useState<Weather>("sunny");
  const [visibility, setVisibility] = useState<Visibility>("great");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newEntry: NewDiaryEntry = { date, weather, visibility, comment };
      const created = await createDiary(newEntry); 
      onAdd(created);
      setDate("");
      setComment("");
      setError("");
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data);
      } else {
        setError("Unknown error occurred");
      }
    }
  };

  return (
    <div>
      <h2>Add new entry</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          Date:{" "}
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div>
          Weather:{" "}
          {(["sunny", "rainy", "cloudy", "stormy", "windy"] as Weather[]).map(
            (w) => (
              <label key={w}>
                <input
                  type="radio"
                  name="weather"
                  value={w}
                  checked={weather === w}
                  onChange={() => setWeather(w)}
                />
                {w}
              </label>
            )
          )}
        </div>

        <div>
          Visibility:{" "}
          {(["great", "good", "ok", "poor"] as Visibility[]).map((v) => (
            <label key={v}>
              <input
                type="radio"
                name="visibility"
                value={v}
                checked={visibility === v}
                onChange={() => setVisibility(v)}
              />
              {v}
            </label>
          ))}
        </div>

        <div>
          Comment:{" "}
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default DiaryForm;
