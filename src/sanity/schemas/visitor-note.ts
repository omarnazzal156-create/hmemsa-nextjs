/**
 * Sanity schema for visitor notes (the public notes wall).
 *
 * The Sanity Studio for this project lives outside this repo, so add this
 * type to the Studio's schema list there. Documents are created by
 * POST /api/notes with approved=false; flip `approved` to true in the
 * Studio to publish a note on the Meknes mission page.
 */
import { defineField, defineType } from "sanity";

export const visitorNote = defineType({
  name: "visitorNote",
  title: "Visitor Note",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name (shown publicly)",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "Email (private — never displayed)",
      type: "string",
    }),
    defineField({
      name: "kind",
      title: "Type",
      type: "string",
      options: {
        list: [
          { title: "Note of support", value: "support" },
          { title: "Question", value: "question" },
        ],
      },
    }),
    defineField({
      name: "message",
      title: "Note / question",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "approved",
      title: "Approved — show on the website",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "page",
      title: "Page",
      type: "string",
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "message", approved: "approved" },
    prepare({ title, subtitle, approved }) {
      return {
        title: `${approved ? "✓ " : "⏳ "}${title || "Anonymous"}`,
        subtitle,
      };
    },
  },
});
