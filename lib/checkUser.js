import { cache } from "react";
import { db } from "./prisma";
import { auth, currentUser } from "@clerk/nextjs/server";

// cache(): the Header and the page both call this, so it runs once per request.
export const checkUser = cache(async () => {
  // auth() reads the session token locally. currentUser() is a network call to
  // Clerk, so only make it when the user's details are needed to create the row.
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  try {
    const loggedInUser = await db.user.findUnique({
      where: {
        clerkUserId: userId,
      },
    });

    if (loggedInUser) {
      return loggedInUser;
    }

    const user = await currentUser();
    if (!user) {
      return null;
    }

    // if not found, create a new user. Email sign-ups often have no first or
    // last name, so skip the missing parts instead of storing "null null".
    const name =
      [user.firstName, user.lastName].filter(Boolean).join(" ") || null;

    try {
      return await db.user.create({
        data: {
          clerkUserId: user.id,
          name,
          email:
            user.primaryEmailAddress?.emailAddress ??
            user.emailAddresses[0]?.emailAddress,
          imageUrl: user.imageUrl,
        },
      });
    } catch (error) {
      // The Header and the page both call this on a new user's first visit.
      // If the other call created the user first, use that record.
      if (error.code === "P2002") {
        return await db.user.findUnique({ where: { clerkUserId: user.id } });
      }
      throw error;
    }
  } catch (error) {
    console.error("Error fetching user data:", error);
    return null;
  }
});
