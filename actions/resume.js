"use server";
import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { generateText } from "@/lib/gemini";
import { revalidatePath } from "next/cache";
import { improvePrompt, normalizeBullets } from "@/app/lib/resumePrompt";


export async function saveResume(content) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },
  });
  if (!user) throw new Error("User not found");

  try {
    // The upsert method is used to either create a new record or update an existing one.
    // The where clause is used to specify the condition for the update operation.
    // If the condition is not met, a new record is created.
    // The update object specifies the fields to be updated.
    // The create object specifies the fields for the new record if it needs to be created.
    const resume = await db.resume.upsert({
      where: {
        userId: user.id,
      },
      update: {
        content,
      },
      create: {
        userId: user.id,
        content,
      },
    });
    // revalidatePath is used to revalidate a page at a specific path after a change has been made.
    // It will re-run getStaticProps for the page at the specified path and re-generate the page.
    // In this case, we are revalidating the /resume page after a new resume has been saved.
    // This ensures that the resume page is always up-to-date with the latest changes.
    revalidatePath("/resume");
    return resume;
  } catch (error) {
    console.error("Error saving resume:", error);
    throw new Error("Failed to save resume");
  }
}

export async function getResume() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },
    include: {
      resume: true,
    },
  });
  if (!user) throw new Error("User not found");

  // the resume was already loaded by the include above
  return user.resume;
}

export async function improveWithAi(current, type) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  // fetch the user and their associated industryInsight
  // this is needed to get the industry and its associated insights
  // which are used to generate the improved resume text
  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },
    include: {
      industryInsight: true, // 'include' is used to fetch related data (industryInsight) along with the user
    },
  });
  if (!user) throw new Error("User not found");

  const prompt = improvePrompt(current, type, user.industry);

  try {
    return normalizeBullets(await generateText(prompt));
  } catch (error) {
    console.error("Error improving content:", error);
    throw new Error("Failed to improve content");
  }
}
