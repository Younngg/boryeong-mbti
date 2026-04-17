"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ResultCard } from "@/components/ResultCard";
import { BOOKING_URL } from "@/lib/booking";
import { captureElementToPng } from "@/lib/captureResultPng";
import { results } from "@/data/results";

function parseType(raw: string | null): number | null {
  if (raw === null || raw === "") return null;
  const n = Number.parseInt(raw, 10);
  if (!Number.isInteger(n) || n < 1 || n > 10) return null;
  return n;
}

function ResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const captureRef = useRef<HTMLDivElement>(null);
  const [toast, setToast] = useState<string | null>(null);

  const typeId = parseType(searchParams.get("type"));
  const result = typeId !== null ? results[typeId] : undefined;

  useEffect(() => {
    if (typeId === null || result === undefined) {
      router.replace("/");
    }
  }, [typeId, result, router]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  }, []);

  const copyLink = useCallback(async () => {
    if (typeId === null) return;
    const url = `${window.location.origin}/result?type=${typeId}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast("링크가 복사되었어요.");
    } catch {
      showToast("복사에 실패했어요. 브라우저 설정을 확인해 주세요.");
    }
  }, [showToast, typeId]);

  const downloadImage = useCallback(async () => {
    const el = captureRef.current;
    if (!el) return;

    const dpr = window.devicePixelRatio || 1;
    const pixelRatio = Math.min(3, Math.max(2, Math.round(dpr)));

    el.classList.add("snapshot-export", "snapshot-compact-export");
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    try {
      const dataUrl = await captureElementToPng(el, pixelRatio);

      const link = document.createElement("a");
      link.download = `boryeong-result-${typeId ?? "unknown"}.png`;
      link.href = dataUrl;
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast("이미지를 저장했어요.");
    } catch {
      showToast("이미지 저장에 실패했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      el.classList.remove("snapshot-export", "snapshot-compact-export");
    }
  }, [showToast, typeId]);

  if (typeId === null || result === undefined) {
    return (
      <main className="flex flex-1 items-center justify-center py-16 text-sm text-gray-500">
        이동 중…
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col gap-6 py-4">
      <div ref={captureRef} data-capture-root className="rounded-xl bg-white p-2">
        <ResultCard result={result} />
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:gap-8">
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex min-h-[54px] flex-1 items-center justify-center rounded-xl border border-gray-200 bg-white px-5 text-base font-semibold text-gray-800 shadow-md transition hover:bg-gray-50 active:scale-[0.99]"
        >
          링크 복사
        </button>
        <button
          type="button"
          onClick={downloadImage}
          className="inline-flex min-h-[54px] flex-1 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 px-5 text-base font-semibold text-emerald-900 shadow-md transition hover:bg-emerald-100 active:scale-[0.99]"
        >
          결과 이미지 저장
        </button>
      </div>

      {toast ? (
        <p className="animate-fade-in text-center text-sm text-gray-600" role="status">
          {toast}
        </p>
      ) : null}

      <section className="animate-fade-in rounded-xl border border-emerald-100 bg-gradient-to-b from-emerald-50/90 to-white p-6 shadow-md">
        <h2 className="text-lg font-bold text-gray-900">우리 아이를 더 잘 이해하고 싶다면?</h2>
        <p className="mt-3 leading-relaxed text-gray-700">
          아이의 성향을 알면 교육 방법도 달라집니다.
          <br />
          보령향교 프로그램 신청 시 부모교육도 함께 참여하실 수 있습니다.
        </p>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex min-h-[54px] w-full items-center justify-center rounded-xl bg-green-600 px-5 text-center text-base font-bold text-white shadow-md transition hover:bg-green-700 hover:shadow-lg active:scale-[0.99]"
        >
          👉 프로그램 신청하고 부모교육 함께 참여하기
        </a>
      </section>

      <Link
        href="/"
        className="mb-4 text-center text-sm font-medium text-gray-500 underline-offset-4 hover:text-gray-800 hover:underline"
      >
        처음으로
      </Link>
    </main>
  );
}

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <main className="flex flex-1 items-center justify-center py-16 text-sm text-gray-500">불러오는 중…</main>
      }
    >
      <ResultContent />
    </Suspense>
  );
}
