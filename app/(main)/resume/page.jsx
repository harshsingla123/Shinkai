import { getResume } from "@/actions/resume";
import React from "react";
import ResumeBuilder from "../_components/ResumeBuilder";

export const metadata = { title: "Resume Builder" };

const ResumePage = async () => {
  const resume = await getResume();

  return (
    <div className="w-full">
      <ResumeBuilder
        initialContent={resume?.content}
        initialUpdatedAt={resume?.updatedAt}
      />
    </div>
  );
};

export default ResumePage;
