-- Applied once. The marker prevents redeploys from recreating deleted articles.
create table if not exists content_private.editorial_migrations (version text primary key);
do $migration$
begin
  insert into content_private.editorial_migrations values ('education-guides-v1') on conflict do nothing;
  if not found then return; end if;

  alter table public.articles
    add column if not exists image_alt text not null default '',
    add column if not exists inquiry_prompt text not null default '',
    add column if not exists essay_slug text not null default '';

  update public.articles set is_published=false, is_featured=false
    where slug in ('product-thinking','engineering-scale','better-ux','sustainable-growth','ai-agents-production','resilient-frontend');

  insert into public.articles (slug, title, excerpt, category, image_path, publish_date, read_minutes, is_featured, is_published, body, image_alt, inquiry_prompt, essay_slug)
  values ('exam-feedback-design', 'Designing exam feedback that leads to the next practice', 'Design mock exam results that help learners understand mistakes, find the right lesson and choose what to practise next.', 'product', '/images/articles/exam-feedback-design.png', '2026-12-20', '3', 'True', 'True', 'Your learners finish a mock exam and see a score. What can they do next? If the only option is to retake the whole test, the platform has thrown away the most useful detail: which questions the learner struggled with and how to practise them again.

A useful result screen answers three questions: What did I get wrong? Why was it wrong? Where can I practise that idea again? The score still belongs there. It just shouldn’t be the end of the experience.

## Show the mistake in context

Keep the original question, the learner’s answer, and the correct answer together. Explain the distinction that matters. A learner preparing for Italy’s driving theory test might confuse a sharp-bend warning with a sign that tells them which side of an obstruction to pass. Showing the correct option fixes the immediate item; explaining the difference gives the learner something to take into the next question.

In the Italian driving theory course Amaj built for Mimmo Academy, the exam report keeps the question in Italian and provides explanations in Persian. The question preserves the exam-language context. The explanation lets the learner focus on why they got it wrong.

## Give each mistake a route back to practice

A list of mistakes is useful only if a learner can do something with it. Tag questions to the lesson or topic they belong to. Then give the learner a link from the mistakes view to practice in that topic. If the mapping doesn’t exist yet, a reliable link to the relevant lesson is a better first release than a recommendation engine with weak inputs.

Mimmo’s mistakes view links directly to the relevant practice. Learners can also configure a quiz around previous mistakes or questions they marked as uncertain. That distinction matters: an answer they guessed correctly and an answer they understood can look identical in a score. Keep uncertainty separate from correctness rather than silently treating either as a diagnosis.

## What to build first

Start with one course or module. Map each question to one clearly defined objective. Show question-level feedback, add the direct practice link, and offer a retry made up of relevant items. Only add automated recommendations once those mechanics work and you have enough evidence to judge them.

To see whether the feature helps learners act, measure how often they go from a result to the relevant practice and how often they complete that practice. If you also measure improvement, compare performance on different questions about the same objective rather than counting a memorized retry as mastery. Those are suggested measurements, not outcomes we claim for Mimmo.', 'A loop leads from one crossed answer back to an empty answer circle.', 'Bring a sample result screen without learner data. We can map the shortest route from one mistake to a useful retry.', 'what-should-i-practise-next') on conflict (slug) do nothing;

  insert into public.articles (slug, title, excerpt, category, image_path, publish_date, read_minutes, is_featured, is_published, body, image_alt, inquiry_prompt, essay_slug)
  values ('extend-or-replace-lms', 'Should your school extend its LMS or replace it?', 'Ask two vendors to run the same missed question through your school’s workflow. Where the demo breaks tells you what to buy.', 'engineering', '/images/articles/extend-or-replace-lms.png', '2026-12-20', '2', 'False', 'True', 'Every Friday, imagine a coordinator exporting mock exam scores, asking teachers which topics pupils missed and emailing practice links. A new LMS is on the budget agenda. Before you invite bids for a migration, ask the coordinator to walk you through one Friday.

## Follow one wrong answer

Use a test account. Miss a question on verb tense, finish the quiz and sign out. On a phone, sign back in and open the assigned practice. Can the teacher see both the original attempt and the retry? Ask for a live demonstration using your course. A slide labelled “adaptive learning” leaves every step of this test open.

## Use the first broken step to set the budget

Configure the existing system if it already records answers by topic and can assign a practice set. Pay for someone to map the question bank and train a teacher. Test what happens when that teacher adds a new question next term.

Extend it if the data is available but the handoff is missing. Ask for a sample export containing a stable learner ID, attempt ID, question version and topic. Give a supplier one class and one destination for retries. Require a repeat import to leave assignments unchanged.

Consider replacement if the vendor only releases totals, cannot offer item-level access and your teaching model depends on individual review. A custom dashboard cannot reconstruct which answers produced 7/10. Check whether moving assessment alone would let you keep enrolment and billing in place.

## Ask for the cost of leaving

Have each bidder price the same school year, including staff time for tagging, support during exams, licences and exporting history. Ask them to restore one past result after a question has been edited. If the old answer now looks wrong, resolve that before moving a cohort.

For the pilot, count how many learners reach the assigned practice unaided and how many Friday handoffs still need a person. Decide with the coordinator what would justify rolling out to another class before the first demo.', 'A cobalt tile fits into the only open slot in a grid.', 'Tell us where your demo stopped and which LMS you use. We can scope a one-course pilot.', 'what-should-i-practise-next') on conflict (slug) do nothing;

  insert into public.articles (slug, title, excerpt, category, image_path, publish_date, read_minutes, is_featured, is_published, body, image_alt, inquiry_prompt, essay_slug)
  values ('bilingual-exam-design', 'Which parts of a mock exam should you translate?', 'A practical review for language schools preparing learners for an exam in another language. Start with the moment an explanation becomes a hint.', 'design', '/images/articles/bilingual-exam-design.png', '2026-12-20', '2', 'False', 'True', 'A learner can explain a road rule in Persian but misses the word “except” in an Italian question. Put the Persian explanation beside the question and the learner may pass your mock exam without ever recognising the exception. Hide it entirely and they may repeat the same mistake.

## Choose what the score should mean

Ask your academic lead to finish this sentence before commissioning translations. “A pass on this mock tells us the learner can …” If the answer includes reading Italian under time pressure, keep the timed question and options in Italian. In a lesson about the road rule itself, let the learner open the translation early. Label those attempts as assisted so teachers can interpret them separately.

## Review three screens with a teacher

Before the attempt, explain the timer, navigation and submission rules in the learner’s preferred language where the exam format allows it. Ask a new learner to show you how to flag a question without starting the clock.

During the attempt, check a long Italian option on a narrow phone with Persian navigation. Keep the option letter attached to its text. Switch the interface language and confirm the same answer stays selected. A mirrored layout can make a selection appear to move.

After submission, bring the original wording back beside the answer. In the Italian driving theory course Amaj built for Mimmo Academy, the report pairs the Italian question with a Persian explanation. Ask a teacher to identify the exact word that changes the answer and explain it in context.

## Budget for the second edit

In a supplier demo, change “always” to “sometimes” in a sample item. Who sees that the explanation needs review? Can a teacher hold the revised question until both versions agree? Open yesterday’s result to check that it still shows yesterday’s wording.

Run the review on ten difficult items before pricing the full bank. Record the minutes spent on translation, subject review and phone checks separately. That gives your school a basis for estimating the next batch and deciding who owns each correction.', 'Two arrows point in opposite directions around the same marked point.', 'Send us the two languages and a sample question you own. We can map what learners see before and after submission.', 'what-should-i-practise-next') on conflict (slug) do nothing;

  update public.site_settings set contact_eyebrow='For schools and academies',
    contact_heading='Plan your next', contact_heading_accent='learning platform',
    contact_intro='Where do learners or teachers get stuck? Tell us about your courses, exams or reporting and the tools you use today.',
    footer_tagline='Learning, practice and assessment platforms for schools and academies.'
    where id=1 and contact_heading='Let''s Build Something' and footer_tagline='Engineering Purposeful Digital Solutions.';

  update public.projects set description='Italian driving theory for Persian speakers. Exam reports connect mistakes to targeted practice.',
    url='https://www.amaj.agency/work/mimmo-academy' where slug='mimmo' and url='https://mimmoacademy.com/';
  update public.staff set role='Full-stack Web Developer' where slug='sepehr' and role='full stack Web Developer';
  notify pgrst, 'reload schema';
end
$migration$;
