const express = require("express");
const calculateBmi = require("./bmiCalculator");
const calculateExercises  = require("./ExerciseCalculator");
const app = express();

app.use(express.json());


app.get("/hello", (req: any, res: any) => {
  res.send("HI FULL STACK");
});



app.get("/bmi", (req: any, res: any) => {
  const { height, weight } = req.query;

  if (!height || !weight) {
    return res.status(400).json({ error: "Missing height or weight" });
  }

  const h = Number(height);
  const w = Number(weight);

  if (isNaN(h) || isNaN(w)) {
    return res.status(400).json({ error: "Height and weight must be numbers" });
  }

  const result = calculateBmi(h, w);

  return res.json({
    height: h,
    weight: w,
    bmi: result,
  });
});

/*
{
  "daily_exercises": [1, 0, 2, 0, 3, 0, 2.5],
  "target": 2.5
}*/

app.post('/exercises', (req: any, res: any) => {
  const { daily_exercises, target } = req.body;

  if (!daily_exercises || !target) {
    return res.status(400).json({ error: "parameters missing" });
  }

  if (!Array.isArray(daily_exercises) || isNaN(Number(target))) {
    return res.status(400).json({ error: "malformatted parameters" });
  }

  const result= calculateExercises(daily_exercises, Number(target));
  res.json(result);
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
