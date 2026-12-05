import { SignUp } from "@clerk/nextjs";
import React from "react";

export const metadata = { title: "Sign Up" };

const SignUpPage = () => {
  return (
    <div className="flex mb-10">
      <SignUp
        appearance={{
          elements: {
            card: "shadow-lg rounded-xl", // Size control
          },
        }}
      />
    </div>
  );
};

export default SignUpPage;
