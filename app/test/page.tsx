"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { QuestionCard } from "@/components/QuestionCard";
import { questions } from "@/data/questions";
import { scoreToType, sumScore } from "@/lib/score";

export default function TestPage() {
  const router = useRouter();
  const total = questions.length;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(0 | 1)[]>([]);

  const handleSelect = useCallback(
    (choice: 0 | 1) => {
      const nextAnswers = [...answers, choice];
      if (nextAnswers.length === total) {
        const score = sumScore(nextAnswers);
        const type = scoreToType(score);
        router.push(`/result?type=${type}`);
        return;
      }
      setAnswers(nextAnswers);
      setStep((s) => s + 1);
    },
    [answers, router, total],
  );

  const item = questions[step];
  const questionNumber = step + 1;

  return (
    <main className="flex flex-1 flex-col py-4">
      <QuestionCard
        item={item}
        current={questionNumber}
        total={total}
        onSelect={handleSelect}
      />
    </main>
  );
}
