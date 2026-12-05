"use client";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import QuizResult from "./QuizResult";

const scoreTone = (score) => {
  if (score >= 80) return "text-success bg-success/10 border-success/20";
  if (score >= 50) return "text-warning bg-warning/10 border-warning/20";
  return "text-destructive bg-destructive/10 border-destructive/20";
};

const QuizList = ({ assessments }) => {
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const router = useRouter();
  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="space-y-1.5">
            <CardTitle className="text-lg">Recent Quizzes</CardTitle>
            <CardDescription>
              Review your recent quiz performance
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push("/interview/mock")}
          >
            <Plus /> New Quiz
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {assessments.map((assessment, index) => (
            <button
              type="button"
              onClick={() => setSelectedQuiz(assessment)}
              key={index}
              className="group flex w-full items-center gap-4 rounded-xl border bg-background/40 p-4 text-left transition-colors hover:border-primary/40 hover:bg-accent/40"
            >
              <span
                className={`flex size-14 shrink-0 flex-col items-center justify-center rounded-lg border text-sm font-bold ${scoreTone(
                  assessment.quizScore
                )}`}
              >
                {assessment.quizScore.toFixed(0)}%
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold">Quiz {index + 1}</p>
                  {assessment.createdAt && (
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(assessment.createdAt), "MMM d, yyyy")}
                    </span>
                  )}
                </div>
                {assessment.improvementTip && (
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {assessment.improvementTip}
                  </p>
                )}
              </div>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </button>
          ))}
        </CardContent>
      </Card>

      <Dialog
        open={!!selectedQuiz}
        onOpenChange={(open) => setSelectedQuiz(null)}
      >
        <DialogContent className="max-h-[85vh] w-[92vw] overflow-y-auto sm:max-w-3xl scrollbar-hide">
          <DialogTitle className="sr-only">Quiz result</DialogTitle>
          <QuizResult
            result={selectedQuiz}
            onStartNew={() => router.push("/interview/mock")}
          />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default QuizList;
