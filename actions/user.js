"use server";
import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { generateAIInsights } from "./dashboard";
import { checkUser } from "@/lib/checkUser";

export async function updateUser(data) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },
  });

  if (!user) throw new Error("User not found");

  try {
    // Only ask the AI when this industry has no insights yet. The AI call is
    // slow (often 20s+) and can fail when Google is busy, so skip it when we can,
    // and keep it outside the database transaction so it can't time it out.
    const existing = await db.industryInsight.findUnique({
      where: { industry: data.industry },
    });
    const insights = existing ? null : await generateAIInsights(data.industry);

    const result = await db.$transaction(
      async (tx) => {
        // upsert, in case another user created this industry meanwhile
        const industryInsight = insights
          ? await tx.industryInsight.upsert({
              where: { industry: data.industry },
              update: {},
              create: {
                industry: data.industry,
                ...insights,
                nextUpdatedAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
              },
            })
          : existing;

        // update user with industry and values
        const updatedUser = await tx.user.update({
          where: {
            clerkUserId: userId,
          },
          data: {
            industry: data.industry,
            experience: data.experience,
            bio: data.bio,
            skills: data.skills,
          },
        });

        return {
          updatedUser,
          industryInsight,
        };
      },
      {
        timeout: 10000, // default is 5 seconds
      }
    );
    return result;
  } catch (error) {
    console.error("Error in updateUser", error.message);
    // Include the reason so the error popup says what actually went wrong
    throw new Error(`Failed to update profile: ${error.message}`, {
      cause: error.message,
    });
  }
}

export async function getUserOnboardingStatus() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  // On a user's first visit after signing up, this page can render before the
  // Header has created their database row, so create it here if it's missing.
  const user = await checkUser();
  if (!user) throw new Error("Failed to check onboarding status");

  return {
    isOnboarded: !!user.industry,
  };
}
