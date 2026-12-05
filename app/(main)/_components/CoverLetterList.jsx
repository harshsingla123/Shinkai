"use client";
import { deleteCoverLetter } from "@/actions/coverLetter";
import React, { useState } from "react";
import { format } from "date-fns";
import { Eye, FileText, Loader2, PlusCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import PageHeader from "@/components/custom/PageHeader";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

function formatCreatedAt(date) {
  return `Created ${format(new Date(date), "MMMM do, yyyy")}`;
}

const CoverLetterList = ({ initialCoverLetters = [] }) => {
  // The page loads the list on the server and passes it in
  const [coverLetters, setCoverLetters] = useState(initialCoverLetters);
  const [deletingId, setDeletingId] = useState(null);
  const [redirectingId, setRedirectingId] = useState(null);
  const [redirectingNew, setRedirectingNew] = useState(false);
  const router = useRouter();

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deleteCoverLetter(id);
      toast.success("Cover letter deleted");
      // remove it here rather than reloading the whole list
      setCoverLetters((letters) => letters.filter((letter) => letter.id !== id));
    } catch (error) {
      console.error("Error in handleDelete", error.message);
      toast.error("Failed to delete cover letter");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="h-full w-full space-y-8">
      <PageHeader
        eyebrow="Cover Letters"
        title="My Cover Letters"
        description="AI-written cover letters tailored to each role you apply for."
        actions={
          <Button
            size="lg"
            onClick={() => {
              setRedirectingNew(true);
              router.push("/ai-cover-letter/new");
            }}
          >
            {redirectingNew ? (
              <>
                <Loader2 className="animate-spin" />
                Redirecting...
              </>
            ) : (
              <>
                <PlusCircle />
                Create New
              </>
            )}
          </Button>
        }
      />

      <div className="w-full">
          <>
            {Array.isArray(coverLetters) && coverLetters.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {coverLetters.map((coverLetter) => (
                  <div
                    key={coverLetter.id}
                    className="card-hover group flex flex-col rounded-xl border bg-card/70 p-5 backdrop-blur-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="icon-tile">
                        <FileText className="size-5" />
                      </span>
                      <div className="flex gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label="Open cover letter"
                          onClick={() => {
                            setRedirectingId(coverLetter.id);
                            router.push(`/ai-cover-letter/${coverLetter.id}`);
                          }}
                        >
                          {redirectingId === coverLetter.id ? (
                            <Loader2 className="animate-spin" />
                          ) : (
                            <Eye />
                          )}
                        </Button>

                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label="Delete cover letter"
                          className="hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => handleDelete(coverLetter.id)}
                        >
                          {deletingId === coverLetter.id ? (
                            <Loader2 className="animate-spin" />
                          ) : (
                            <Trash2 />
                          )}
                        </Button>
                      </div>
                    </div>
                    <h2 className="mt-4 text-lg font-semibold leading-snug">
                      {coverLetter.jobTitle}
                    </h2>
                    <p className="text-sm text-primary">
                      {coverLetter.companyName}
                    </p>
                    <p className="mt-3 line-clamp-3 flex-1 text-sm text-muted-foreground">
                      {coverLetter.jobDescription}
                    </p>
                    <p className="mt-4 border-t pt-3 text-xs text-muted-foreground">
                      {formatCreatedAt(coverLetter.createdAt)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card/40 px-6 py-16 text-center">
                <span className="icon-tile size-12">
                  <FileText className="size-5" />
                </span>
                <h2 className="mt-4 text-lg font-semibold">
                  No cover letters yet
                </h2>
                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                  You have not created any cover letters yet. Generate your
                  first one in seconds.
                </p>
                <Button asChild className="mt-6">
                  <Link href="/ai-cover-letter/new">
                    <PlusCircle /> Create your first letter
                  </Link>
                </Button>
              </div>
            )}
          </>
      </div>
    </div>
  );
};

export default CoverLetterList;
