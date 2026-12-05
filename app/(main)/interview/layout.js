import React, { Suspense } from "react";
import PageLoader from "@/components/custom/PageLoader";

export const metadata = { title: "Interview Preparation" };

const layout = ({ children }) => {
  return (
    <div className="w-full">
      <Suspense fallback={<PageLoader title="Interview Preparation" />}>
        {children}
      </Suspense>
    </div>
  );
};

export default layout;
