import { PrismaClient } from "@prisma/client";
import { seedState } from "../lib/data/seed";

const prisma = new PrismaClient();

async function main() {
  for (const flower of seedState.flowerTypes) {
    await prisma.flowerType.upsert({
      where: { id: flower.id },
      create: flower,
      update: flower
    });
  }

  for (const user of seedState.users) {
    const { password: _password, ...profile } = user;
    await prisma.user.upsert({
      where: { id: user.id },
      create: profile,
      update: profile
    });
  }

  for (const settings of seedState.settings) {
    await prisma.userSettings.upsert({
      where: { userId: settings.userId },
      create: settings,
      update: settings
    });
  }

  for (const follow of seedState.follows) {
    await prisma.follow.upsert({
      where: { followerId_followingId: follow },
      create: follow,
      update: {}
    });
  }

  for (const prompt of seedState.prompts) {
    await prisma.prompt.upsert({
      where: { id: prompt.id },
      create: prompt,
      update: prompt
    });
  }

  for (const post of seedState.posts) {
    await prisma.post.upsert({
      where: { id: post.id },
      create: {
        ...post,
        createdAt: new Date(post.createdAt)
      },
      update: {
        ...post,
        createdAt: new Date(post.createdAt)
      }
    });
  }

  for (const comment of seedState.comments) {
    await prisma.comment.upsert({
      where: { id: comment.id },
      create: {
        ...comment,
        createdAt: new Date(comment.createdAt)
      },
      update: {
        ...comment,
        createdAt: new Date(comment.createdAt)
      }
    });
  }

  for (const reaction of seedState.reactions) {
    await prisma.reaction.upsert({
      where: { userId_postId: { userId: reaction.userId, postId: reaction.postId } },
      create: {
        ...reaction,
        createdAt: new Date(reaction.createdAt)
      },
      update: {
        type: reaction.type,
        createdAt: new Date(reaction.createdAt)
      }
    });
  }

  for (const streak of seedState.streaks) {
    await prisma.streak.upsert({
      where: { userId: streak.userId },
      create: streak,
      update: streak
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
