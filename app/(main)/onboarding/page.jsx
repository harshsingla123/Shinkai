export const dynamic = "force-dynamic";
import React from "react";
import OnboardingForm from "../_components/onboardingForm";
import { getUserOnboardingStatus } from "@/actions/user";
import { redirect } from "next/navigation";
import { industries } from "@/data/industries";

const OnboardingPage = async () => {
  // check if user is already onboarded

  // redirect() works by throwing, so it must not be called inside the try
  // block, or the catch below would swallow it.
  let isOnboarded = false;
  try {
    ({ isOnboarded } = await getUserOnboardingStatus());
  } catch (error) {
    // Handle auth/db errors gracefully
    console.error("Error in onboarding check:", error.message);
    redirect("/");
  }

  if (isOnboarded) {
    redirect("/dashboard");
  }

  return (
    <div className="w-full ">
      <div className="space-y-2 mb-4 containter px-4">
        <h1 className="text-4xl md:text-6xl font-bold gradient-title gradient">
          Onboarding Form
        </h1>
        <p className="text-muted-foreground">
          Please tell us about your professional background and what drives you.
        </p>
      </div>

      <OnboardingForm industries={industries} />
    </div>
  );
};

export default OnboardingPage;
