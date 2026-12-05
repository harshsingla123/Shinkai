export const dynamic = "force-dynamic";
import React from "react";
import OnboardingForm from "../_components/onboardingForm";
import { getUserOnboardingStatus } from "@/actions/user";
import { redirect } from "next/navigation";
import { industries } from "@/data/industries";

export const metadata = { title: "Complete Your Profile" };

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
    <div className="mx-auto w-full max-w-2xl space-y-8">
      <div className="space-y-3 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Welcome to Shinkai
        </p>
        <h1 className="gradient-title text-3xl md:text-5xl">
          Complete Your Profile
        </h1>
        <p className="mx-auto max-w-lg text-muted-foreground">
          Tell us about your professional background so we can personalize your
          insights, resume and interview prep.
        </p>
      </div>

      <OnboardingForm industries={industries} />
    </div>
  );
};

export default OnboardingPage;
