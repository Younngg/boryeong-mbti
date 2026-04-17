import Link from "next/link";

export default function HomePage() {
  return (
    <main className="animate-fade-in flex flex-1 flex-col justify-center gap-8 py-10">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">보령향교</p>
        <h1 className="text-3xl font-bold leading-tight text-gray-900">인물 성향 테스트</h1>
        <p className="leading-relaxed text-gray-800">
          <br />
          <span className="font-semibold">보령향교</span>는 조선시대 지방의 교육을 담당하던 학교로, 
          <br />
          유학을 배우고 인재를 키우던 공간입니다.
          <br />
          <br />
          대성전에는 <span className="font-semibold">공자를 비롯한 5성(五聖)과 4현, 그리고 우리나라 18현의 위패</span>가 모셔져 있어요.
          <br />
          <br />
          그렇다면… 
          <br />
          👉 이 인물들 중 나와 가장 닮은 사람은 누구일까요? 👀
          <br />
          <br />
          짧은 질문으로 나의 활동 성향을 알아보고, 어울리는 향교 프로그램을 만나보세요.
        </p>
      </header>
      <section className="rounded-2xl border border-gray-100 bg-gray-50/80 p-6 shadow-sm">
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex gap-2">
            <span className="text-brand">•</span>
            약 2분 · 질문 10개
          </li>
        </ul>
      </section>

      <Link
        href="/test"
        className="inline-flex min-h-[56px] w-full items-center justify-center rounded-xl bg-brand px-6 text-lg font-semibold text-white shadow-md transition hover:bg-brand-dark active:scale-[0.99]"
      >
        테스트 시작하기
      </Link>
    </main>
  );
}
