import type {
  DropdownExerciseConfig,
  PracticeScreenConfig,
  SelectOption,
  SentenceDragExerciseConfig,
  WordBankItem,
} from "@/types/practice";

/** Số nhãn khác nhau trong wordBank (don't × 3 vẫn tính là 1). */
export function countUniqueWordBankLabels(wordBank: WordBankItem[]): number {
  const seen = new Set<string>();
  for (const item of wordBank) {
    seen.add(item.label.trim().toLowerCase());
  }
  return seen.size;
}

export function sentenceDragShouldBeDropdown(
  screen: SentenceDragExerciseConfig,
): boolean {
  return countUniqueWordBankLabels(screen.wordBank) <= 2;
}

const DISTRACTOR_POOL = ["not", "didn't", "isn't", "am not", "aren't"];

function pickDistractor(labels: string[]): string {
  const lower = new Set(labels.map((l) => l.toLowerCase()));
  return (
    DISTRACTOR_POOL.find((d) => !lower.has(d.toLowerCase())) ?? "not"
  );
}

export function sentenceDragToDropdown(
  screen: SentenceDragExerciseConfig,
): DropdownExerciseConfig {
  const labels = [
    ...new Map(
      screen.wordBank.map((w) => [w.label.trim().toLowerCase(), w.label] as const),
    ).values(),
  ];
  const labelByWordId = new Map(
    screen.wordBank.map((w) => [w.id, w.label] as const),
  );

  const questions = screen.sentences.map((sentence) => {
    const parts: DropdownExerciseConfig["questions"][number]["parts"] = [];

    for (const part of sentence.parts) {
      if (part.kind === "text") {
        parts.push(part);
        continue;
      }

      const correctLabel =
        labelByWordId.get(part.correctWordId) ?? labels[0] ?? "";
      const options: SelectOption[] = labels.map((label, index) => ({
        id: `${part.id}-o${index}`,
        label,
      }));
      if (options.length <= 2) {
        options.push({
          id: `${part.id}-dist`,
          label: pickDistractor(labels),
        });
      }
      const correctOptionId =
        options.find((o) => o.label === correctLabel)?.id ?? options[0].id;

      parts.push({
        kind: "select",
        id: part.id,
        options,
        correctOptionId,
      });
    }

    return { id: sentence.id, parts };
  });

  return {
    type: "dropdown",
    title: screen.title
      .replace(/\bDrag\b/gi, "Choose")
      .replace(/\bKéo\b/g, "Chọn"),
    instruction: screen.instruction
      .replace(/\bDrag\b[^.]+\./gi, "Choose the correct option from the list.")
      .replace(/Kéo[^.]+\./g, "Chọn đáp án đúng trong danh sách."),
    questions,
  };
}

/** Chỉ 2 đáp án (don't/doesn't…): dùng dropdown, không kéo thả. */
export function normalizePracticeScreen(
  screen: PracticeScreenConfig,
): PracticeScreenConfig {
  if (screen.type === "sentence-drag" && sentenceDragShouldBeDropdown(screen)) {
    return sentenceDragToDropdown(screen);
  }
  return screen;
}