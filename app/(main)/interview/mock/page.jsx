import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";
import Quiz from "../../_components/Quiz";
import PageHeader from "@/components/custom/PageHeader";

export const metadata = { title: "Mock Interview" };

const MockInterviewPage = () => {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-8">
      <div className="space-y-4">
        <Button asChild variant="ghost" size="sm" className="-ml-2 text-muted-foreground">
          <Link href="/interview">
            <ArrowLeft />
            Back to Interview Preparation
          </Link>
        </Button>

        <PageHeader
          eyebrow="Mock Interview"
          title="Test Your Knowledge"
          description="Answer industry-specific questions and get instant feedback."
        />
      </div>

      <Quiz />
    </div>
  );
};

export default MockInterviewPage;
