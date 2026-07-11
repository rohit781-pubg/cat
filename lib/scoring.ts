export function calculateScore(
  answers: { selected: string | null; correct: string }[]
) {
  let score = 0;
  let correct = 0;
  let wrong = 0;

  for (const a of answers) {
    if (!a.selected) continue;
    if (a.selected === a.correct) {
      score += 3;
      correct += 1;
    } else {
      score -= 1;
      wrong += 1;
    }
  }

  const attempted = answers.filter(a => a.selected).length;
  const accuracy = attempted ? (correct / attempted) * 100 : 0;

  return { score, correct, wrong, attempted, accuracy };
}
