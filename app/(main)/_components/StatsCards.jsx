"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ListChecks, Target, Trophy } from "lucide-react";
import React from "react";

const StatsCards = ({ assessments }) => {
  const getAverageScore = () => {
    if (!assessments.length) return 0;
    const totalScore = assessments.reduce(
      (sum, assessment) => sum + assessment.quizScore,
      0
    );

    return (totalScore / assessments.length).toFixed(1);
  };

  const getLatestAssessment = () => {
    if (!assessments.length) return null;
    // assessments are sorted oldest first
    return assessments[assessments.length - 1];
  };

  const getTotalQuestions = () => {
    if (!assessments.length) return 0;
    return assessments.reduce(
      (sum, assessment) => sum + assessment.questions.length,
      0
    );
  };

  const stats = [
    {
      title: "Average Score",
      value: `${getAverageScore()}%`,
      hint: "Across all assessments",
      icon: Trophy,
    },
    {
      title: "Questions Practiced",
      value: getTotalQuestions(),
      hint: "Total questions answered",
      icon: ListChecks,
    },
    {
      title: "Latest Score",
      value: `${getLatestAssessment()?.quizScore.toFixed(1) ?? 0}%`,
      hint: "Most recent quiz",
      icon: Target,
    },
  ];

  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map(({ title, value, hint, icon: Icon }) => (
        <Card key={title} className="card-hover gap-4">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {title}
            </CardTitle>
            <span className="icon-tile size-9">
              <Icon className="size-4" />
            </span>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold tracking-tight">{value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;
