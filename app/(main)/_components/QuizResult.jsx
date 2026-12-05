import { CheckCircle2, Lightbulb, Trophy, XCircle } from "lucide-react";
import React from "react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const QuizResult = ({ result, hideStartNew = false, onStartNew }) => {
  if (!result) {
    return null;
  }

  const correctCount = result.questions.filter((q) => q.isCorrect).length;

  return (
    <div className="space-y-6">
      {/* score overview */}
      <div className="rounded-2xl border bg-card/60 p-6 text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-warning/15 text-warning">
          <Trophy className="size-6" />
        </span>
        <h2 className="gradient-title mt-4 text-2xl md:text-3xl">
          Quiz Results
        </h2>
        <p className="text-brand mt-2 text-5xl font-bold tracking-tight">
          {result.quizScore.toFixed(1)}%
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {correctCount} of {result.questions.length} answered correctly
        </p>
        <Progress value={result.quizScore} className="mx-auto mt-5 max-w-md" />
      </div>

      {/* improvement tip */}
      {result.improvementTip && (
        <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
          <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="font-medium">Improvement Tip</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {result.improvementTip}
            </p>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Question Review</h3>
        {result.questions.map((question, index) => (
          <div
            key={index}
            className={`space-y-3 rounded-xl border-l-4 border bg-card/40 p-4 ${
              question.isCorrect ? "border-l-success" : "border-l-destructive"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium">
                <span className="text-muted-foreground">Q{index + 1}.</span>{" "}
                {question.question}
              </p>
              {question.isCorrect ? (
                <CheckCircle2 className="size-5 shrink-0 text-success" />
              ) : (
                <XCircle className="size-5 shrink-0 text-destructive" />
              )}
            </div>

            <div className="space-y-1 text-sm">
              <p>
                <span className="text-muted-foreground">Your answer: </span>
                {question.userAnswer}
              </p>
              {!question.isCorrect && (
                <p>
                  <span className="text-muted-foreground">Correct answer: </span>
                  <span className="text-success">{question.answer}</span>
                </p>
              )}
            </div>

            <div className="rounded-lg bg-muted/60 p-3 text-sm">
              <p className="font-medium">Explanation</p>
              <p className="mt-1 text-muted-foreground">{question.explanation}</p>
            </div>
          </div>
        ))}
      </div>

      {!hideStartNew && (
        <Button className="w-full" size="lg" onClick={onStartNew}>
          Start New Quiz
        </Button>
      )}
    </div>
  );
};

export default QuizResult;
