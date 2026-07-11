import ReviewTable from "@/components/ReviewTable";

export default function ResultPage() {
  const rows = [
    { q: "Q1", selected: "B", correct: "B", isCorrect: true },
    { q: "Q2", selected: "A", correct: "D", isCorrect: false },
    { q: "Q3", selected: null, correct: "A", isCorrect: false }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Review</h1>
      <ReviewTable rows={rows} />
    </div>
  );
}
