import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// get user by clerk userID

export const getUserByClerkId = query({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    if (!userId) return null;

    return await ctx.db
      .query("users")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();
  },
});

// Create or update user (sync from clerk)

export const upsertUser = mutation({
  args: {
    userId: v.string(),
    name: v.string(),
    email: v.string(),
    imageUrl: v.string(),
  },
  handler: async (ctx, { userId, name, email, imageUrl }) => {
    const existngUser = await ctx.db
      .query("users")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();

    if (existngUser) {
      await ctx.db.patch(existngUser._id, { name, imageUrl });
      return existngUser._id;
    }
    return await ctx.db.insert("users", { userId, name, email, imageUrl });
  },
});

// search uses by name or email

export const searchUsers = query({
    args: {searchTerm: v.string() },
    handler: async (ctx, {searchTerm}) => {
        if (!searchTerm.trim()) return [];

        const normalizedSearch = searchTerm.toLowerCase().trim();

        // Get all users and filter them by name or email containing the serach term

        const allUsers = await ctx.db.query("users").collect();

        return allUsers
           .filter(
            (user)=>
                user.name.toLowerCase().includes(normalizedSearch) || user.email.toLowerCase().includes(normalizedSearch)
           )
           .slice(0, 20); // limmit to 20 results  for performance
    },
});
