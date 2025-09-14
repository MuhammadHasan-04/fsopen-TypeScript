interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

 
const calculateExercises = (dailyHours: number[], target: number) => {
  const periodLength = dailyHours.length;
  const trainingDays = dailyHours.filter(h => h > 0).length;
  const average = dailyHours.reduce((a, b) => a + b, 0) / periodLength;
  const success = average >= target;
  const rating = average >= target ? 3 : average >= target * 0.75 ? 2 : 1;
  const ratingDescription =
    rating === 3 ? "great job" : rating === 2 ? "not too bad but could be better" : "you need to work harder";

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average
  };
};

module.exports = calculateExercises;

