"use client";

import type { QuestionItem } from "@/data/questions";

type Props = {
  item: QuestionItem;
  current: number;
  total: number;
  onSelect: (choice: 0 | 1) => void;
};

export function QuestionCard({ item, current, total, onSelect }: Props) {
  const progress = Math.round((current / total) * 100);

  return (
    <div className="animate-fade-in flex w-full max-w-md flex-col gap-6">
      <div className="flex items-start justify-between gap-3 text-xs text-gray-400">
        <span className="font-medium">© 보령향교</span>
        <span className="tabular-nums font-semibold">
          {current}/{total}
        </span>
      </div>

      <div
        className="h-1 w-full overflow-hidden rounded-full bg-gray-200"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
      >
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex min-h-[180px] items-center justify-center px-1">
        <h2 className="text-center text-xl font-bold leading-relaxed text-gray-900 sm:text-2xl">
          {item.question}
        </h2>
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => onSelect(1)}
          className="min-h-[56px] w-full rounded-md bg-brand px-4 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-brand-dark active:scale-[0.99]"
        >
          {item.a}
        </button>
        <button
          type="button"
          onClick={() => onSelect(0)}
          className="min-h-[56px] w-full rounded-md bg-brand px-4 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-brand-dark active:scale-[0.99]"
        >
          {item.b}
        </button>
      </div>
    </div>
  );
}
