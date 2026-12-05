import React from "react";

const MainLayout = ({ children }) => {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      {children}
    </div>
  );
};

export default MainLayout;
