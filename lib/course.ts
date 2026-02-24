export type Lesson = {
  id: string;
  title: string;
  module: string;
  videoUrl?: string;
  content: string;
};

export const COURSE_KEY = "psychology-that-works";
export const COURSE_TITLE = "Psychology That Works";
export const COURSE_TAGLINE = "Improve your life using practical psychological mechanisms.";

export const lessons: Lesson[] = [
  {
    id: "m1-l1",
    module: "Module 1 — Understanding Yourself",
    title: "How your mind really works",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content:
      "This is a placeholder lesson. Replace with your real text content.\n\nKey idea: awareness precedes change."
  },
  {
    id: "m2-l1",
    module: "Module 2 — Control Over Thinking",
    title: "Breaking negative thought loops",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content:
      "Placeholder. Add practical reframing steps and examples."
  },
  {
    id: "m3-l1",
    module: "Module 3 — Emotions & Stability",
    title: "Emotional regulation basics",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content:
      "Placeholder. Add your anxiety/stress mechanics."
  }
];
