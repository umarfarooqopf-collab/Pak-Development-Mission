// Describes every editable thing in the admin panel. The same definitions drive
// the editor forms (browser) and the validation (server), so they never disagree.

export type FieldType =
  | "text"
  | "textarea"
  | "image"
  | "file"
  | "url"
  | "date"
  | "number"
  | "checkbox"
  | "select"
  | "stringList"
  | "imageList"
  | "list";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  max?: number;
  help?: string;
  options?: { value: string; label: string }[];
  fields?: Field[]; // for "list": the fields of each item
};

export type ContentSectionDef = { key: string; label: string; description: string; fields: Field[] };

export const CONTENT_SECTIONS: ContentSectionDef[] = [
  {
    key: "about",
    label: "Who we are",
    description: "Introduction shown on the homepage below the CEO message.",
    fields: [
      { name: "heading", label: "Heading", type: "text", required: true, max: 120 },
      { name: "text", label: "Text", type: "textarea", required: true, max: 4000, help: "Leave an empty line between paragraphs." },
      { name: "image", label: "Photo", type: "image" },
    ],
  },
  {
    key: "mission",
    label: "Vision, mission & values",
    description: "Shown on the homepage.",
    fields: [
      { name: "vision", label: "Vision", type: "textarea", max: 1000 },
      { name: "mission", label: "Mission", type: "textarea", max: 1000 },
      { name: "values", label: "Core values", type: "stringList", max: 80 },
    ],
  },
  {
    key: "impact",
    label: "Impact numbers",
    description: "The numbers strip on the homepage. Only use figures you can back up, and name the source.",
    fields: [
      { name: "intro", label: "Short note", type: "text", max: 200 },
      {
        name: "stats",
        label: "Numbers",
        type: "list",
        fields: [
          { name: "value", label: "Number", type: "text", required: true, max: 20 },
          { name: "label", label: "What it counts", type: "text", required: true, max: 140 },
          { name: "source", label: "Source", type: "text", max: 80 },
        ],
      },
    ],
  },
  {
    key: "stories",
    label: "Success stories",
    description: "Real stories from PDM's work. The section is hidden when the list is empty.",
    fields: [
      { name: "intro", label: "Short note", type: "text", max: 200 },
      {
        name: "items",
        label: "Stories",
        type: "list",
        fields: [
          { name: "title", label: "Title", type: "text", required: true, max: 140 },
          { name: "text", label: "Story", type: "textarea", required: true, max: 1500 },
          { name: "image", label: "Photo", type: "image" },
          { name: "source", label: "Source", type: "text", max: 80 },
        ],
      },
    ],
  },
  {
    key: "donations",
    label: "Donations & bank details",
    description: "How donations are used (homepage) and the bank details (homepage and Donate page).",
    fields: [
      { name: "intro", label: "Short note", type: "text", max: 300 },
      {
        name: "steps",
        label: "How donations are used",
        type: "list",
        fields: [
          { name: "title", label: "Step", type: "text", required: true, max: 100 },
          { name: "text", label: "Explanation", type: "textarea", required: true, max: 500 },
        ],
      },
      { name: "example", label: "Example of what a donation buys", type: "text", max: 200 },
      { name: "exampleSource", label: "Source of the example", type: "text", max: 80 },
      { name: "bankName", label: "Bank name", type: "text", max: 120 },
      { name: "accountTitle", label: "Account title", type: "text", max: 120 },
      { name: "iban", label: "IBAN", type: "text", max: 40 },
      { name: "swift", label: "SWIFT code", type: "text", max: 20 },
      { name: "pledgeUrl", label: "Pledge form link", type: "url" },
    ],
  },
  {
    key: "faq",
    label: "FAQ",
    description: "Questions and answers on the homepage.",
    fields: [
      {
        name: "items",
        label: "Questions",
        type: "list",
        fields: [
          { name: "question", label: "Question", type: "text", required: true, max: 200 },
          { name: "answer", label: "Answer", type: "textarea", required: true, max: 1500 },
        ],
      },
    ],
  },
  {
    key: "partners",
    label: "Partners & networks",
    description: "Partner logos on the homepage and the Networking page.",
    fields: [
      { name: "intro", label: "Short note", type: "text", max: 300 },
      {
        name: "items",
        label: "Partners",
        type: "list",
        fields: [
          { name: "name", label: "Name", type: "text", required: true, max: 120 },
          { name: "logo", label: "Logo", type: "image" },
          { name: "group", label: "Group", type: "text", max: 60, help: "For example: Alliances & Memberships" },
          { name: "description", label: "Description", type: "textarea", max: 800 },
        ],
      },
    ],
  },
  {
    key: "contact",
    label: "Contact details",
    description: "Shown on the Contact page and footer of the homepage.",
    fields: [
      { name: "email", label: "Email", type: "text", max: 120 },
      { name: "phone", label: "Phone", type: "text", max: 40 },
      { name: "address", label: "Address", type: "text", max: 200 },
    ],
  },
];

export type CollectionDef = {
  name: string;
  label: string;
  singular: string;
  table: string;
  description: string;
  slugFrom?: string;
  titleField: string;
  subtitleField?: string;
  imageField?: string;
  orderBy: string;
  fields: Field[];
};

const sortField: Field = { name: "sort_order", label: "Order", type: "number", help: "Lower numbers come first." };
const publishedField: Field = { name: "published", label: "Show on the website", type: "checkbox" };

export const COLLECTIONS: Record<string, CollectionDef> = {
  projects: {
    name: "projects",
    label: "Projects",
    singular: "project",
    table: "projects",
    description: "Projects with photos, shown on the homepage and the Projects page.",
    slugFrom: "title",
    titleField: "title",
    subtitleField: "program_area",
    imageField: "image",
    orderBy: "featured DESC, sort_order, id",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 200 },
      { name: "slug", label: "Web address (slug)", type: "text", max: 160, help: "Leave empty to create it from the title." },
      { name: "program_area", label: "Program area", type: "text", max: 120 },
      { name: "location", label: "Location", type: "text", max: 200 },
      { name: "period", label: "Year or period", type: "text", max: 100 },
      { name: "partners", label: "Partners / funding", type: "text", max: 300 },
      { name: "summary", label: "Short summary", type: "textarea", max: 600 },
      { name: "body", label: "Full description", type: "textarea", max: 20000, help: "Leave an empty line between paragraphs." },
      { name: "outcome", label: "Result / outcome", type: "textarea", max: 1000 },
      { name: "image", label: "Main photo", type: "image" },
      { name: "gallery", label: "More photos", type: "imageList" },
      { name: "source", label: "Source", type: "text", max: 200, help: "For example: Annual Report 2023" },
      { name: "featured", label: "Feature on the homepage", type: "checkbox" },
      publishedField,
      sortField,
    ],
  },
  team: {
    name: "team",
    label: "Team",
    singular: "team member",
    table: "team_members",
    description: "People shown on the Team page and the homepage.",
    titleField: "name",
    subtitleField: "designation",
    imageField: "image",
    orderBy: "sort_order, id",
    fields: [
      { name: "name", label: "Name", type: "text", required: true, max: 160 },
      { name: "designation", label: "Designation", type: "text", max: 200 },
      { name: "bio", label: "Short bio", type: "textarea", max: 2000 },
      { name: "image", label: "Photo", type: "image" },
      publishedField,
      sortField,
    ],
  },
  gallery: {
    name: "gallery",
    label: "Gallery",
    singular: "photo",
    table: "gallery_items",
    description: "Photos on the homepage gallery and the Gallery page.",
    titleField: "caption",
    imageField: "image",
    orderBy: "sort_order, id",
    fields: [
      { name: "image", label: "Photo", type: "image", required: true },
      { name: "caption", label: "Caption", type: "text", max: 300 },
      publishedField,
      sortField,
    ],
  },
  news: {
    name: "news",
    label: "News & publications",
    singular: "post",
    table: "news_posts",
    description: "News, reports and events. Publications appear on the Publications page.",
    slugFrom: "title",
    titleField: "title",
    subtitleField: "kind",
    imageField: "image",
    orderBy: "published_at DESC, id DESC",
    fields: [
      {
        name: "kind",
        label: "Type",
        type: "select",
        required: true,
        options: [
          { value: "news", label: "News" },
          { value: "publication", label: "Publication / report" },
          { value: "event", label: "Event" },
        ],
      },
      { name: "title", label: "Title", type: "text", required: true, max: 200 },
      { name: "slug", label: "Web address (slug)", type: "text", max: 160, help: "Leave empty to create it from the title." },
      { name: "published_at", label: "Date", type: "date" },
      { name: "location", label: "Location", type: "text", max: 200 },
      { name: "summary", label: "Summary", type: "textarea", max: 1000 },
      { name: "body", label: "Full text", type: "textarea", max: 20000 },
      { name: "image", label: "Cover photo", type: "image" },
      { name: "file_url", label: "PDF file", type: "file", help: "Upload a PDF, or enter a link." },
      publishedField,
    ],
  },
};

export type CollectionName = keyof typeof COLLECTIONS;

export const isCollectionName = (v: string): v is CollectionName => Object.hasOwn(COLLECTIONS, v);
export const getContentSectionDef = (key: string) => CONTENT_SECTIONS.find((s) => s.key === key);
