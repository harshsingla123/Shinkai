import React from "react";
import CoverLetterBuilder from "../../_components/CoverLetterBuilder";

export const metadata = { title: "New Cover Letter" };

const CoverLetterPage = () => {
  return (
    <div className="w-full">
      <CoverLetterBuilder />
    </div>
  );
};

export default CoverLetterPage;
