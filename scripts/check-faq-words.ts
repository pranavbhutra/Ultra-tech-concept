import { FAQS, FAQ_CATEGORIES, countWords } from "../src/content/faqs";

const MIN_WORDS = 45;
const MAX_WORDS = 100;
let hasFailure = false;

if (FAQS.length !== 20) {
  console.error(`[FAQ CHECK FAILED] Expected 20 FAQs, found ${FAQS.length}.`);
  hasFailure = true;
}

if (FAQ_CATEGORIES.length !== 5) {
  console.error(
    `[FAQ CHECK FAILED] Expected 5 FAQ categories, found ${FAQ_CATEGORIES.length}.`
  );
  hasFailure = true;
}

for (const faq of FAQS) {
  const words = countWords(faq.answer);
  if (words < MIN_WORDS || words > MAX_WORDS) {
    console.error(
      `[FAQ CHECK FAILED] "${faq.id}" has ${words} words (expected ${MIN_WORDS}–${MAX_WORDS}).`
    );
    hasFailure = true;
  } else {
    console.log(`[FAQ CHECK OK] "${faq.id}": ${words} words.`);
  }
}

if (hasFailure) {
  process.exit(1);
}
