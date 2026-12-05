import React from "react";
import OnboardingForm from "../_components/onboardingForm";
import { getUserOnboardingStatus } from "@/actions/user";
import { redirect } from "next/navigation";
import { industries } from "@/data/industries";
import StatsCards from "../_components/StatsCards";
import { getAssessments } from "@/actions/interview";
import PerformanceChart from "../_components/PerformanceChart";
import QuizList from "../_components/QuizList";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { GraduationCapIcon } from "lucide-react";
import PageHeader from "@/components/custom/PageHeader";

const InterviewPage = async () => {
  // The onboarding check and the assessments don't depend on each other,
  // so fetch them at the same time instead of one after the other.
  const [{ isOnboarded }, assessments] = await Promise.all([
    getUserOnboardingStatus(),
    getAssessments(),
  ]);

  if (!isOnboarded) {
    redirect("/onboarding");
  }

  return (
    <div className="w-full space-y-8">
      <PageHeader
        eyebrow="Interview Prep"
        title="Interview Preparation"
        description="Practice with industry-specific mock quizzes and track how you improve."
        actions={
          <Button asChild size="lg">
            <Link href="/interview/mock">
              <GraduationCapIcon /> Start New Mock
            </Link>
          </Button>
        }
      />

      <div className="space-y-6">
        {assessments.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card/40 px-6 py-16 text-center">
            <span className="icon-tile size-12">
              <GraduationCapIcon className="size-5" />
            </span>
            <h2 className="mt-4 text-lg font-semibold">No assessments yet</h2>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              You have not taken any assessments yet. Let&apos;s get started
              with your first mock interview.
            </p>
            <Button asChild className="mt-6">
              <Link href="/interview/mock">Take your first quiz</Link>
            </Button>
          </div>
        ) : (
          <>
            <StatsCards assessments={assessments} />
            <PerformanceChart assessments={assessments} />
            <QuizList assessments={assessments} />
          </>
        )}
      </div>
    </div>
  );
};

export default InterviewPage;
