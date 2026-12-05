import React from "react";
import CoverLetterList from "../_components/CoverLetterList";
import { getCoverLetters } from "@/actions/coverLetter";

const AICoverLetterPage = async () => {
  // Load the list on the server so it arrives with the page, instead of
  // fetching it from the browser after the page has opened.
  const coverLetters = await getCoverLetters();

  return (
    <div className="w-full">
      <CoverLetterList initialCoverLetters={coverLetters} />
    </div>
  );
};

export default AICoverLetterPage;
