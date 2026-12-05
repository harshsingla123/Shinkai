"use client";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  Download,
  DownloadCloud,
  Edit,
  Eye,
  Loader2,
  Save,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { resumeSchema } from "@/app/lib/schema";
import { Textarea } from "@/components/ui/textarea";
import EntryForm from "./EntryForm";
import dynamic from "next/dynamic";
import { entriesToMarkdown } from "@/app/lib/helper";
import { buildResumeDocument, cleanResumeHtml } from "@/app/lib/resumePdf";
import { useUser } from "@clerk/nextjs";
import useFetch from "@/hooks/use-fetch";
import { saveResume } from "@/actions/resume";
import { toast } from "sonner";
import { format } from "date-fns";

// The markdown editor is a large package, so load it only when it's shown
// instead of shipping it with the rest of the page.
const MDEditor = dynamic(() => import("@uiw/react-md-editor"), {
  ssr: false,
  loading: () => (
    <div className="h-[800px] animate-pulse rounded-md border bg-muted/50" />
  ),
});
const MarkdownPreview = dynamic(
  () => import("@uiw/react-md-editor").then((mod) => mod.default.Markdown),
  { ssr: false }
);

function formatUpdatedAt(date) {
  return `Last Updated at ${format(
    new Date(date),
    "MMMM do, yyyy 'at' hh:mm a"
  )}`;
}

const ResumeBuilder = ({ initialContent, initialUpdatedAt }) => {
  // The page already loaded the resume on the server, so start from its
  // save time instead of fetching it again in the browser.
  const [updatedAt, setUpdatedAt] = useState(initialUpdatedAt ?? null);

  const [activeTab, setActiveTab] = useState("edit");
  const [resumeMode, setResumeMode] = useState("preview");
  const [previewContent, setPreviewContent] = useState(initialContent);
  const [isGenerating, setIsGenerating] = useState(false);

  const { user } = useUser();

  const {
    control,
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resumeSchema),
    defaultValues: {
      contactInfo: {
        email: "", // ✅ Must have these for register to work
        mobile: "",
        linkedin: "",
        twitter: "",
      },
      summary: "",
      skills: "",
      experience: [],
      education: [],
      projects: [],
    },
  });

  const {
    loading: isSaving,
    fn: saveResumeFn,
    data: saveResult,
    error: saveError,
  } = useFetch(saveResume);

  const formValues = watch();

  // useEffect(() => {
  //   if (initialContent) setActiveTab("preview");
  // }, [initialContent]);

  // Update preview content when form values change
  useEffect(() => {
    if (activeTab === "edit") {
      const newContent = getCombinedContent();
      setPreviewContent(newContent ? newContent : initialContent);
    }
  }, [formValues, activeTab]);

  // Handle save result
  useEffect(() => {
    if (activeTab === "edit" && resumeMode === "preview") {
      const timeout = setTimeout(() => {
        const newContent = getCombinedContent();
        // Keep the saved resume when the form is still empty
        setPreviewContent(newContent || initialContent || "");
      }, 500);

      return () => clearTimeout(timeout);
    }
  }, [formValues, activeTab, resumeMode]);

  const getContactMarkdown = () => {
    const { contactInfo } = formValues;
    // Show links as readable text (e.g. "linkedin.com/in/name"), which
    // recruiters and ATS parsers can read even on a printed copy
    const shortUrl = (url) =>
      url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
    const parts = [];
    if (contactInfo.email) parts.push(contactInfo.email);
    if (contactInfo.mobile) parts.push(contactInfo.mobile);
    if (contactInfo.linkedin)
      parts.push(`[${shortUrl(contactInfo.linkedin)}](${contactInfo.linkedin})`);
    if (contactInfo.twitter)
      parts.push(`[${shortUrl(contactInfo.twitter)}](${contactInfo.twitter})`);

    return parts.length > 0
      ? `# ${user?.fullName ?? ""}\n\n${parts.join(" | ")}`
      : "";
  };

  // Combines the form sections into one markdown resume
  const getCombinedContent = () => {
    const { summary, skills, education, experience, projects } = formValues;

    const sections = [
      getContactMarkdown(),
      summary && `## Professional Summary\n\n${summary}`,
      skills && `## Skills\n\n${skills}`,
      entriesToMarkdown(education, "Education"),
      entriesToMarkdown(experience, "Experience"),
      entriesToMarkdown(projects, "Projects"),
    ];

    // Filter out falsy values and join into a single string
    return sections.filter(Boolean).join("\n\n");
  };

  // Opens a print-ready, one-page resume in a new tab and starts the browser's
  // print dialog ("Save as PDF"). Uses the properly rendered markdown from the
  // hidden #resume-pdf element, so bold text, bullets and links all work.
  const generatePDF = () => {
    const rendered =
      document.querySelector("#resume-pdf .wmde-markdown") ||
      document.getElementById("resume-pdf");
    if (!previewContent?.trim() || !rendered?.innerHTML.trim()) {
      toast.error("Add some resume content before downloading");
      return;
    }

    setIsGenerating(true);

    try {
      const htmlContent = buildResumeDocument(
        cleanResumeHtml(rendered.innerHTML),
        user?.fullName
      );

      // Create blob and open
      const blob = new Blob([htmlContent], { type: "text/html" });
      const url = URL.createObjectURL(blob);

      // Open in new tab
      window.open(url, "_blank");

      // Cleanup
      setTimeout(() => {
        URL.revokeObjectURL(url);
        setIsGenerating(false);
      }, 1000);
    } catch (error) {
      console.error("PDF generation error:", error);
      setIsGenerating(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      const formattedContent = previewContent
        .replace(/\n/g, "\n") // Normalize newlines
        .replace(/\n\s*\n/g, "\n\n") // Normalize multiple newlines to double newlines
        .trim();

      // saveResume returns the saved row, so no second request is needed
      const saved = await saveResumeFn(previewContent);
      if (saved?.updatedAt) setUpdatedAt(saved.updatedAt);
    } catch (error) {
      console.error("Save error:", error);
    }
  };

  return (
    <div className="w-full space-y-8">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Resume
          </p>
          <h1 className="gradient-title text-3xl md:text-5xl">
            Resume Builder
          </h1>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <span
              className={`size-2 rounded-full ${
                updatedAt ? "bg-success" : "bg-muted-foreground/50"
              }`}
            />
            {updatedAt ? formatUpdatedAt(updatedAt) : "Not saved yet"}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={handleSubmit(onSubmit)}
            disabled={isSaving}
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Save
              </>
            )}
          </Button>

          <Button onClick={generatePDF} disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating PDF...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Download PDF
              </>
            )}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="edit" className="w-full">
        <TabsList>
          <TabsTrigger onClick={() => setActiveTab("edit")} value="edit">
            Form
          </TabsTrigger>
          <TabsTrigger onClick={() => setActiveTab("preview")} value="preview">
            Markdown
          </TabsTrigger>
        </TabsList>
        <TabsContent value="edit">
          <div className="mt-4 w-full space-y-6">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="w-full space-y-5 rounded-xl border bg-card/50 p-5 md:p-6">
                <h2 className="text-lg font-semibold">Contact Information</h2>
                <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input
                      {...register("contactInfo.email")}
                      type="email"
                      placeholder="example@email.com"
                      errors={errors.contactInfo?.email}
                    />

                    {errors.contactInfo?.email && (
                      <p className="text-sm text-destructive">
                        {errors.contactInfo.email.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Mobile Number</label>
                    <Input
                      {...register("contactInfo.mobile")}
                      type="mobile"
                      placeholder="+91 9923456XXX"
                      errors={errors.contactInfo?.mobile}
                    />

                    {errors.contactInfo?.mobile && (
                      <p className="text-sm text-destructive">
                        {errors.contactInfo.mobile.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Linkedin URL</label>
                    <Input
                      {...register("contactInfo.linkedin")}
                      type="linkedin"
                      placeholder="https://linkedin.com/in/john-doe"
                      errors={errors.contactInfo?.linkedin}
                    />

                    {errors.contactInfo?.linkedin && (
                      <p className="text-sm text-destructive">
                        {errors.contactInfo.linkedin.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Twitter/X Profile
                    </label>
                    <Input
                      {...register("contactInfo.twitter")}
                      type="twitter"
                      placeholder="https://x.com/johndoe"
                      errors={errors.contactInfo?.twitter}
                    />

                    {errors.contactInfo?.twitter && (
                      <p className="text-sm text-destructive">
                        {errors.contactInfo.twitter.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </form>

            <div className="w-full space-y-4 rounded-xl border bg-card/50 p-5 md:p-6">
              <h2 className="text-lg font-semibold">Professional Summary</h2>
              <div className="w-full">
                <Textarea
                  {...register("summary")}
                  type="summary"
                  placeholder="Write your Professional Summary..."
                  errors={errors.summary}
                  className="h-[180px] resize-none"
                />
              </div>
            </div>

            <div>
              <Controller
                name="skills"
                control={control}
                render={({ field }) => (
                  <div className="w-full space-y-4 rounded-xl border bg-card/50 p-5 md:p-6">
                    <h2 className="text-lg font-semibold">Skills</h2>
                    <div className="w-full">
                      <Textarea
                        {...field}
                        type="skills"
                        placeholder="Write your Skills..."
                        errors={errors.skills}
                        className="h-[180px] resize-none"
                      />
                    </div>
                  </div>
                )}
              />
              {errors.skills && (
                <p className="text-sm text-destructive">{errors.skills.message}</p>
              )}
            </div>
            <div>
              <Controller
                name="experience"
                control={control}
                render={({ field }) => (
                  <div className="w-full space-y-4 rounded-xl border bg-card/50 p-5 md:p-6">
                    <h2 className="text-lg font-semibold">Work Experience</h2>
                    <div className="w-full">
                      <EntryForm
                        type="experience"
                        entries={field.value}
                        onChange={field.onChange}
                      />
                    </div>
                  </div>
                )}
              />
              {errors.experience && (
                <p className="text-sm text-destructive">{errors.experience.message}</p>
              )}
            </div>
            <div>
              <Controller
                name="education"
                control={control}
                render={({ field }) => (
                  <div className="w-full space-y-4 rounded-xl border bg-card/50 p-5 md:p-6">
                    <h2 className="text-lg font-semibold">Education</h2>
                    <div className="w-full">
                      <EntryForm
                        type="education"
                        entries={field.value}
                        onChange={field.onChange}
                      />
                    </div>
                  </div>
                )}
              />
              {errors.education && (
                <p className="text-sm text-destructive">{errors.education.message}</p>
              )}
            </div>
            <div>
              <Controller
                name="projects"
                control={control}
                render={({ field }) => (
                  <div className="w-full space-y-4 rounded-xl border bg-card/50 p-5 md:p-6">
                    <h2 className="text-lg font-semibold">Projects</h2>
                    <div className="w-full">
                      <EntryForm
                        type="projects"
                        entries={field.value}
                        onChange={field.onChange}
                      />
                    </div>
                  </div>
                )}
              />
              {errors.projects && (
                <p className="text-sm text-destructive">{errors.projects.message}</p>
              )}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="preview">
          {activeTab === "preview" && (
            <Button
              variant="link"
              type="button"
              className="mb-2"
              onClick={() =>
                setResumeMode(resumeMode === "preview" ? "edit" : "preview")
              }
            >
              {resumeMode === "preview" ? (
                <>
                  <Edit className="h-4 w-4" />
                  Edit Resume
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  Show Preview
                </>
              )}
            </Button>
          )}

          {activeTab === "preview" && resumeMode !== "preview" && (
            <div className="mb-3 flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 p-3 text-warning">
              <AlertTriangle className="h-5 w-5" />
              <span className="text-sm">
                You will lose editied markdown if you update the form data.
              </span>
            </div>
          )}

          <div data-color-mode="dark">
            <MDEditor
              value={previewContent}
              onChange={setPreviewContent}
              height={800}
              preview={resumeMode}
            />
          </div>
        </TabsContent>
      </Tabs>

      {/* Rendered copy used by "Download PDF". Kept outside the tabs so it
          exists whichever tab is open (inactive tab content is unmounted). */}
      <div className="hidden" aria-hidden>
        <div id="resume-pdf">
          <MarkdownPreview source={previewContent || ""} />
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
