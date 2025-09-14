import type { DiaryEntry } from "../types";

interface Props {
  diaries: DiaryEntry[];
}

const DiaryList = ({ diaries }: Props) => {
  return (
    <div>
      <h2>Diary entries</h2>
      {diaries.map((d) => (
        <div
          key={d.id}
          style={{ border: "1px solid #ddd", margin: "8px", padding: "8px" }}
        >
          <p>
            <strong>{d.date}</strong>
          </p>
          <p>Weather: {d.weather}</p>
          <p>Visibility: {d.visibility}</p>
          {d.comment && <p>Comment: {d.comment}</p>}
        </div>
      ))}
    </div>
  );
};

export default DiaryList;
