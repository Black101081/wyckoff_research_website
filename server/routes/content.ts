import { router, publicProcedure } from "../_core/trpc";
import { getDb } from "../db";
import { contentPages } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";
import { z } from "zod";

export const contentRouter = router({
  // Get all pages
  getAllPages: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    const pages = await db
      .select()
      .from(contentPages)
      .where(eq(contentPages.published, true))
      .orderBy(contentPages.order);
    return pages;
  }),

  // Get page by slug
  getPageBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;
      const page = await db
        .select()
        .from(contentPages)
        .where(
          and(
            eq(contentPages.slug, input.slug),
            eq(contentPages.published, true)
          )
        )
        .limit(1);
      return page[0] || null;
    }),

  // Get pages by category
  getPagesByCategory: publicProcedure
    .input(z.object({ category: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      const pages = await db
        .select()
        .from(contentPages)
        .where(
          and(
            eq(contentPages.category, input.category),
            eq(contentPages.published, true)
          )
        )
        .orderBy(contentPages.order);
      return pages;
    }),

  // Create page
  createPage: publicProcedure
    .input(
      z.object({
        slug: z.string(),
        title: z.string(),
        description: z.string().optional(),
        content: z.string(),
        category: z.string(),
        order: z.number().optional(),
        published: z.boolean().default(false),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      const result = await db
        .insert(contentPages)
        .values({
          slug: input.slug,
          title: input.title,
          description: input.description,
          content: input.content,
          category: input.category,
          order: input.order || 0,
          published: input.published,
        })
        .returning();
      return result[0];
    }),

  // Update page
  updatePage: publicProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().optional(),
        description: z.string().optional(),
        content: z.string().optional(),
        category: z.string().optional(),
        order: z.number().optional(),
        published: z.boolean().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      const { id, ...updates } = input;
      const result = await db
        .update(contentPages)
        .set({
          ...updates,
          updatedAt: new Date(),
        })
        .where(eq(contentPages.id, id))
        .returning();
      return result[0];
    }),

  // Delete page
  deletePage: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");
      await db.delete(contentPages).where(eq(contentPages.id, input.id));
      return { success: true };
    }),
});

