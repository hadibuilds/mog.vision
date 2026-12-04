import { formatUsd, site } from "./site";

const [single] = site.creditPacks;

/** Shown on the home page and emitted as FAQPage structured data, so the two never drift apart. */
export const faqs = [
  {
    question: "Which iPhones does MOGVISION work on?",
    answer: `${site.requirements}. The scan is built on the TrueDepth camera that powers Face ID. Your signal, the short read of how your features work together, needs an iPhone with Apple Intelligence.`,
  },
  {
    question: "Does my scan leave my iPhone?",
    answer:
      "No. The scan, the 3D model, the measurements and the report are made and kept on your iPhone. There is no account, no upload and no analytics. A scan leaves the phone only if you export or share it yourself.",
  },
  {
    question: "How is a 3D scan different from a selfie?",
    answer:
      "A photo changes with the lens, the light and the tilt of your head. A 3D scan measures the shape itself, so your profile, your jaw and each side of your face can be read from every angle, in millimeters and degrees.",
  },
  {
    question: "What does a scan credit unlock?",
    answer: `Scanning is free. One credit unlocks one scan's full report and tools for good: every measure, measuring by hand, saved sculpts and export. Credits are one-time purchases from ${formatUsd(single.price)}, never expire and follow your iCloud account to a new iPhone. There is no subscription.`,
  },
  {
    question: "Is it medical advice?",
    answer:
      "No. The report describes your face against published research. It is not medical advice, and Sculpt is a visual simulation, not a prediction of any procedure's result.",
  },
  {
    question: "Who is MOGVISION for?",
    answer: "Adults 18 and over who are curious about their own face. Scan only yourself, or someone who has agreed to it.",
  },
] as const;
