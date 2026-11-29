"use server";

import { prisma } from "@/src/lib/prisma";
import { getOrCreateUserId, getSignedInUserId } from "@/src/lib/current-user";

export type FavoriteDog = {
  breed: string;
  imageUrl: string | null;
};

function cleanBreed(breed: string): string {
  const trimmed = breed.trim();
  if (!trimmed || trimmed.length > 100) {
    throw new Error("Invalid breed name");
  }
  return trimmed;
}

export async function getFavorites(): Promise<FavoriteDog[]> {
  const userId = await getOrCreateUserId();
  return prisma.favorite.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: { breed: true, imageUrl: true },
  });
}

export type ToggleFavoriteResult = {
  favorites: FavoriteDog[];
  // True when a guest tried to add a favorite: saving requires logging in.
  loginRequired: boolean;
};

// Adds the breed if it isn't a favorite yet, otherwise removes it.
// Only signed-in users can add; guests can still remove favorites they
// saved before login was required.
// Returns the updated list so the UI can re-render from the source of truth.
export async function toggleFavorite(
  breed: string,
  imageUrl: string | null
): Promise<ToggleFavoriteResult> {
  const userId = await getOrCreateUserId();
  const name = cleanBreed(breed);
  const safeImage = imageUrl?.startsWith("https://") ? imageUrl : null;

  const removed = await prisma.favorite.deleteMany({
    where: { userId, breed: name },
  });
  if (removed.count === 0) {
    if (!(await getSignedInUserId())) {
      return { favorites: await getFavorites(), loginRequired: true };
    }
    await prisma.favorite.upsert({
      where: { userId_breed: { userId, breed: name } },
      create: { userId, breed: name, imageUrl: safeImage },
      update: {},
    });
  }

  return { favorites: await getFavorites(), loginRequired: false };
}

// Removes the breed from the user's favorites. Unlike toggleFavorite this never
// adds, so a double-click or a stale request can't bring a deleted card back.
export async function removeFavorite(breed: string): Promise<FavoriteDog[]> {
  const userId = await getOrCreateUserId();
  await prisma.favorite.deleteMany({
    where: { userId, breed: cleanBreed(breed) },
  });
  return getFavorites();
}
