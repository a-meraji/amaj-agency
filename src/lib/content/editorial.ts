import type { Article, ArticleSummary } from "./database";

const body: ReadonlyArray<readonly ["heading" | "paragraph", string]> = [
  [
    "paragraph",
    "Your learners finish a mock exam and see a score. What can they do next? If the only option is to retake the whole test, the platform has thrown away the most useful detail: which questions the learner struggled with and how to practise them again."
  ],
  [
    "paragraph",
    "A useful result screen answers three questions: What did I get wrong? Why was it wrong? Where can I practise that idea again? The score still belongs there. It just shouldn’t be the end of the experience."
  ],
  [
    "heading",
    "Show the mistake in context"
  ],
  [
    "paragraph",
    "Keep the original question, the learner’s answer, and the correct answer together. Explain the distinction that matters. A learner preparing for Italy’s driving theory test might confuse a sharp-bend warning with a sign that tells them which side of an obstruction to pass. Showing the correct option fixes the immediate item; explaining the difference gives the learner something to take into the next question."
  ],
  [
    "paragraph",
    "In the Italian driving theory course Amaj built for Mimmo Academy, the exam report keeps the question in Italian and provides explanations in Persian. The question preserves the exam-language context. The explanation lets the learner focus on why they got it wrong."
  ],
  [
    "heading",
    "Give each mistake a route back to practice"
  ],
  [
    "paragraph",
    "A list of mistakes is useful only if a learner can do something with it. Tag questions to the lesson or topic they belong to. Then give the learner a link from the mistakes view to practice in that topic. If the mapping doesn’t exist yet, a reliable link to the relevant lesson is a better first release than a recommendation engine with weak inputs."
  ],
  [
    "paragraph",
    "Mimmo’s mistakes view links directly to the relevant practice. Learners can also configure a quiz around previous mistakes or questions they marked as uncertain. That distinction matters: an answer they guessed correctly and an answer they understood can look identical in a score. Keep uncertainty separate from correctness rather than silently treating either as a diagnosis."
  ],
  [
    "heading",
    "What to build first"
  ],
  [
    "paragraph",
    "Start with one course or module. Map each question to one clearly defined objective. Show question-level feedback, add the direct practice link, and offer a retry made up of relevant items. Only add automated recommendations once those mechanics work and you have enough evidence to judge them."
  ],
  [
    "paragraph",
    "To see whether the feature helps learners act, measure how often they go from a result to the relevant practice and how often they complete that practice. If you also measure improvement, compare performance on different questions about the same objective rather than counting a memorized retry as mastery. Those are suggested measurements, not outcomes we claim for Mimmo."
  ]
];

export const examFeedback: Article = {
  id: "editorial-exam-feedback-design",
  slug: "exam-feedback-design",
  title: "Designing exam feedback that leads to the next practice",
  excerpt: "Design mock exam results that help learners understand mistakes, find the right lesson and choose what to practise next.",
  category: "product",
  image_path: "/images/articles/exam-feedback-design.svg",
  publish_date: "2026-12-20",
  read_minutes: 3,
  is_featured: false,
  is_published: true,
  body: body.map(([, text]) => text).join("\n\n"),
};

export const examFeedbackSections = body;

export function includeEditorialArticles(rows: ArticleSummary[]): ArticleSummary[] {
  const summary: ArticleSummary = {
    id: examFeedback.id,
    slug: examFeedback.slug,
    title: examFeedback.title,
    excerpt: examFeedback.excerpt,
    category: examFeedback.category,
    image_path: examFeedback.image_path,
    publish_date: examFeedback.publish_date,
    read_minutes: examFeedback.read_minutes,
    is_featured: examFeedback.is_featured,
    is_published: examFeedback.is_published,
  };
  return [summary, ...rows.filter(({ slug }) => slug !== summary.slug)];
}
