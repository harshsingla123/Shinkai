import React, { Suspense } from "react";
import PageLoader from "@/components/custom/PageLoader";

export const metadata = { title: "Industry Insights" };

const layout = ({ children }) => {
  return (
    <div className="w-full">
      <Suspense fallback={<PageLoader title="Industry Insights" />}>
        {children}
      </Suspense>
    </div>
  );
};

export default layout;
