import type { ResultEntry } from "@/data/results";
import { BOOKING_URL } from "@/lib/booking";

type Props = {
  result: ResultEntry;
};

export function ResultCard({ result }: Props) {
  return (
    <div className="flex flex-col gap-5">
      {/* 1. 결과 헤더 */}
      <header className="animate-fade-in rounded-xl bg-emerald-50 p-6 shadow-md ring-1 ring-emerald-200">
        <p className="text-sm font-semibold text-emerald-800">테스트 결과</p>
        <h1 className="mt-3 text-[1.65rem] font-bold leading-snug tracking-tight text-gray-900 sm:text-3xl">
          우리 아이는
          <br />
          <span className="text-emerald-800">‘{result.type}’</span>입니다
        </h1>
        <p className="mt-4 text-base font-medium text-gray-800 sm:text-lg">
          <span aria-hidden className="mr-1">
            ✨
          </span>
          {result.summaryLine}
        </p>
      </header>

      {/* 2. 대표 인물 — 텍스트 먼저, 사진은 아래·높이 상한 */}
      <section className="animate-fade-in rounded-xl border border-gray-100 bg-white p-5 shadow-md [animation-delay:40ms]">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">대표 인물</p>
        <p className="mt-2 text-lg font-bold text-gray-900">
          {result.name}{" "}
          <span className="text-sm font-semibold text-gray-500">({result.period})</span>
        </p>
        <p className="mt-2 text-base font-semibold text-emerald-800">
          <span className="mr-1" aria-hidden>
            👉
          </span>
          {result.tagline}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-700">설명: {result.descShort}</p>
        {result.imageUrl.trim() ? (
          <div
            data-capture-hide
            className="mt-4 flex max-h-[min(240px,38vh)] w-full items-center justify-center overflow-hidden rounded-xl bg-gray-100 ring-1 ring-gray-200 sm:max-h-[min(280px,42vh)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={result.imageUrl.trim()}
              alt={`${result.name} 초상`}
              className="h-auto max-h-[min(240px,38vh)] w-full object-contain sm:max-h-[min(280px,42vh)]"
              loading="lazy"
              decoding="async"
            />
          </div>
        ) : null}
      </section>

      {/* 3. 아이 성향 체크리스트 */}
      <section className="animate-fade-in rounded-xl border border-gray-100 bg-white p-5 shadow-md [animation-delay:80ms]">
        <h2 className="text-lg font-bold text-gray-900">이런 모습 보인 적 있나요?</h2>
        <ul className="mt-4 space-y-3">
          {result.checklist.map((line) => (
            <li
              key={line}
              className="flex gap-2 text-base leading-snug text-gray-800"
            >
              <span className="mt-0.5 shrink-0 font-bold text-emerald-700" aria-hidden>
                ✔
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. 추천 프로그램 + CTA */}
      <section className="animate-fade-in overflow-hidden rounded-xl border border-emerald-200 bg-white shadow-md ring-1 ring-emerald-100 [animation-delay:120ms]">
        <div className="bg-emerald-50 p-5">
          <h2 className="text-lg font-bold text-gray-900">추천 프로그램</h2>
          <p className="mt-2 text-xl font-bold text-emerald-800">{result.program}</p>
          <p className="mt-2 text-sm leading-relaxed text-gray-700">{result.programBlurb}</p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ backgroundColor: "#16a34a" }}
            className="mt-5 flex min-h-[52px] w-full items-center justify-center rounded-xl px-5 text-base font-bold text-white shadow-md transition hover:brightness-95 active:scale-[0.99]"
          >
            지금 신청하기
          </a>
        </div>
      </section>
    </div>
  );
}
