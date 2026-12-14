import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { IntakeForm } from "@/components/IntakeForm";

const description = "지금 마음을 몇 줄만 적어 주세요. 읽고 어떤 상담이 맞을지 글로 먼저 안내해 드려요. 통화 없이, 한국어로 시작할 수 있어요.";

export const metadata: Metadata = {
  title: "짧은 사전 질문지",
  description,
  alternates: { canonical: "/start" },
  openGraph: { title: "짧은 사전 질문지 | Mindcare Abroad", description, url: "/start", type: "website", images: ["/profile.png.png"] },
};

export default function StartPage() {
  return (
    <>
      <Nav />
      <main className="pt-28 pb-24">
        <section className="max-w-3xl mx-auto px-6">
          <p className="text-xs tracking-[.2em] uppercase mb-4" style={{ color: "var(--cta)", fontFamily: "var(--font-dm-mono)" }}>START HERE</p>
          <h1 className="text-4xl md:text-5xl font-semibold mb-6 leading-tight" style={{ fontFamily: "var(--font-noto-serif)" }}>
            지금 마음을<br />몇 줄만 적어 주세요.
          </h1>
          <p className="text-lg leading-relaxed mb-4" style={{ color: "var(--text-sec)" }}>
            읽고 어떤 상담이 맞을지 <strong style={{ color: "var(--cta)" }}>글로 먼저</strong> 안내해 드려요.
            <br />통화 없이, 한국어로 시작할 수 있어요.
          </p>
          <p className="text-sm mb-12" style={{ color: "var(--text-muted)" }}>약 2분 · 정리 안 된 말도 괜찮아요</p>
          <IntakeForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
