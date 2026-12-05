"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import useFetch from "@/hooks/use-fetch";
import { getCoverLetter } from "@/actions/coverLetter";
import dynamic from "next/dynamic";
import PageHeader from "@/components/custom/PageHeader";

// The markdown editor is a large package, so load it only when it's shown.
const MDEditor = dynamic(() => import("@uiw/react-md-editor"), {
  ssr: false,
  loading: () => (
    <div className="h-[800px] animate-pulse rounded-md border bg-muted/50" />
  ),
});

const CoverLetter = () => {
  const [content, setContent] = useState("");
  const params = useParams(); // { id: 'some-id' }
  const id = params?.id;


  // Use useFetch to fetch cover letter by id
  const {
    data: coverLetter,
    loading: isFetching,
    error,
    fn: fetchCoverLetter,
  } = useFetch(getCoverLetter);

  useEffect(() => {
    if (id) fetchCoverLetter(id); // call on mount
  }, [id]);

  useEffect(() => {
    if (coverLetter?.content) {
      setContent(coverLetter.content);
    }
  }, [coverLetter]);

  return (
    <div className="h-full w-full space-y-8">
      {isFetching ? (
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="h-5 w-40 animate-pulse rounded bg-muted" />
            <div className="h-12 w-2/3 animate-pulse rounded-lg bg-muted" />
          </div>
          <div className="h-[600px] animate-pulse rounded-xl border bg-muted/50" />
        </div>
      ) : (
        <>
          <div className="space-y-4">
            <Button asChild variant="ghost" size="sm" className="-ml-2 text-muted-foreground">
              <Link href="/ai-cover-letter">
                <ArrowLeft />
                Back to Cover Letters
              </Link>
            </Button>
            <PageHeader
              eyebrow="Cover Letter"
              title={
                <>
                  {coverLetter?.jobTitle}{" "}
                  <span className="text-muted-foreground/70">at</span>{" "}
                  {coverLetter?.companyName}
                </>
              }
            />
          </div>
          {/* markdown editor here */}
          <div data-color-mode="dark">
            <MDEditor
              value={content}
              onChange={(val) => setContent(val || "")}
              height={800}
              preview="edit"
            />
          </div>
        </>
      )}
    </div>
  );
};

export default CoverLetter;
