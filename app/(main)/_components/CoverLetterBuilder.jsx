"use client";
import { generateCoverLetter } from "@/actions/coverLetter";
import { coverLetterSchema } from "@/app/lib/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import useFetch from "@/hooks/use-fetch";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2, Sparkles } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import PageHeader from "@/components/custom/PageHeader";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";

import { toast } from "sonner";

const CoverLetterBuilder = () => {
  const router = useRouter();
  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(coverLetterSchema),
    defaultValues: {
      jobTitle: "",
      companyName: "",
      jobDescription: "",
    },
  });

  // Wrap the API call using useFetch
  const {
    fn: submitCoverLetter,
    loading: isSaving,
    error,
  } = useFetch(async (values) => {
    const result = await generateCoverLetter(values);

    toast.success("Cover letter saved successfully!");

    if (result?.id) {
      router.push(`/ai-cover-letter/${result.id}`);
    } else {
      toast.error("Failed to generate cover letter.");
    }

    return result;
  });

  const onSubmit = (values) => {
    submitCoverLetter(values);
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8">
      <div className="space-y-4">
        <Button asChild variant="ghost" size="sm" className="-ml-2 text-muted-foreground">
          <Link href="/ai-cover-letter">
            <ArrowLeft />
            Back to Cover Letters
          </Link>
        </Button>
        <PageHeader
          eyebrow="Cover Letter"
          title="Create Cover Letter"
          description="Generate a tailored cover letter for your next job application."
        />
      </div>

      <Card>
        <CardHeader className="border-b">
          <CardTitle className="text-lg">Job Details</CardTitle>
          <CardDescription>
            Provide information about the position you are applying for
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="companyName" className="text-sm font-medium">
                  Company Name
                </label>
                <Input
                  id="companyName"
                  {...register("companyName")}
                  type="text"
                  placeholder="e.g. Google"
                />

                {errors.companyName && (
                  <p className="text-sm text-destructive">
                    {errors.companyName.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label htmlFor="jobTitle" className="text-sm font-medium">
                  Job Title
                </label>
                <Input
                  id="jobTitle"
                  {...register("jobTitle")}
                  type="text"
                  placeholder="e.g. Frontend Developer"
                />

                {errors.jobTitle && (
                  <p className="text-sm text-destructive">
                    {errors.jobTitle.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="jobDescription" className="text-sm font-medium">
                Job Description
              </label>
              <Textarea
                id="jobDescription"
                {...register("jobDescription")}
                placeholder="Paste the job description here..."
                className="h-[220px] resize-none"
              />

              {errors.jobDescription && (
                <p className="text-sm text-destructive">
                  {errors.jobDescription.message}
                </p>
              )}
            </div>
            <div className="flex justify-end">
              <Button disabled={isSaving} type="submit" size="lg">
                {isSaving ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles />
                    Generate Cover Letter
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CoverLetterBuilder;
