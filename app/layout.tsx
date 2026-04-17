import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const noto = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "보령향교 인물 성향 테스트",
  description: "짧은 질문으로 나의 활동 성향을 알아보는 테스트",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={`${noto.className} min-h-dvh bg-white text-gray-900 antialiased`}>
        <div className="mx-auto flex min-h-dvh max-w-lg flex-col px-4 pb-10 pt-6 sm:px-6">{children}</div>
      </body>
    </html>
  );
}
