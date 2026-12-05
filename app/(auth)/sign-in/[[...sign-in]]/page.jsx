import { SignIn } from "@clerk/nextjs";
import React from "react";

export const metadata = { title: "Sign In" };

const SignInPage = () => {
  return (
    <div>
      <SignIn />
    </div>
  );
};

export default SignInPage;
