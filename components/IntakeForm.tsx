"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { useLang } from "@/lib/LanguageContext";
import { bookingLinks } from "@/lib/booking";
import { WEB3FORMS_ACCESS_KEY, intakeEmail, topics, methods, formats } from "@/lib/intake";

type Status = "idle" | "sending" | "done" | "error";

const label = "block text-base font-semibold mb-3";
const hint = "text-sm mt-2";
const box = "w-full rounded-2xl border px-4 py-3 text-base outline-none focus:ring-2";
const boxStyle = { backgroundColor: "#fffdf8", borderColor: "var(--line)", color: "var(--text)" } as const;

function Chip({ name, value, type, children }: { name: string; value: string; type: "checkbox" | "radio"; children: React.ReactNode }) {
  return (
    <label className="cursor-pointer">
      <input type={type} name={name} value={value} className="peer sr-only" />
      <span
        className="inline-flex min-h-11 items-center rounded-full border border-[var(--cta)] text-[var(--cta)] px-4 py-2 text-sm transition peer-checked:bg-[var(--cta)] peer-checked:text-white peer-focus-visible:ring-2"
      >
        {children}
      </span>
    </label>
  );
}

export function IntakeForm() {
  const { lang } = useLang();
  const ko = lang === "ko";
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("botcheck")) return;
    const name = String(fd.get("name") || "").trim();
    const country = String(fd.get("country") || "").trim();
    const topicIds = fd.getAll("topic").map(String);
    const topicText = topics.filter((t) => topicIds.includes(t.id)).map((t) => t.ko).join(", ") || "-";
    const format = formats.find((f) => f.id === fd.get("format"))?.ko || "-";
    const method = methods.find((m) => m.id === fd.get("method"))?.ko || "-";
    const story = String(fd.get("story") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const messenger = String(fd.get("messenger") || "").trim() || "-";

    const body = [
      `이름(닉네임): ${name || "-"}`,
      `사는 곳: ${country}`,
      `이야기하고 싶은 주제: ${topicText}`,
      `상담 형태: ${format}`,
      `원하는 방식: ${method}`,
      `연락처 이메일: ${email}`,
      `카카오톡·왓츠앱: ${messenger}`,
      "",
      "지금 마음:",
      story,
    ].join("\n");

    track("intake_submit", { topics: topicIds.join(",") });

    if (!WEB3FORMS_ACCESS_KEY) {
      const subject = encodeURIComponent(`[사전 질문지] ${name || "익명"} · ${country}`);
      window.location.href = `mailto:${intakeEmail}?subject=${subject}&body=${encodeURIComponent(body)}`;
      setStatus("done");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `[사전 질문지] ${name || "익명"} · ${country}`,
          from_name: "Mindcare Abroad 사전 질문지",
          replyto: email,
          message: body,
        }),
      });
      const json = await res.json();
      setStatus(json.success ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-3xl p-8 md:p-10" style={{ backgroundColor: "var(--surface)" }}>
        <p className="text-2xl md:text-3xl font-semibold mb-4" style={{ fontFamily: "var(--font-noto-serif)" }}>
          {ko ? "마음을 꺼내 주셔서 고마워요." : "Thank you for sharing."}
        </p>
        <p className="leading-relaxed mb-8" style={{ color: "var(--text-sec)" }}>
          {ko
            ? WEB3FORMS_ACCESS_KEY
              ? "보내 주신 내용을 읽고, 어떤 상담이 맞을지 글로 먼저 안내해 드릴게요."
              : "메일 앱이 열렸다면 '보내기'를 눌러 주세요. 읽고 어떤 상담이 맞을지 글로 먼저 안내해 드릴게요."
            : "I'll read what you wrote and reply in writing with the option that may suit you."}
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href={bookingLinks.selection} className="inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold text-white" style={{ backgroundColor: "var(--cta)" }}>
            {ko ? "바로 시간 예약하기" : "Book a time now"}
          </Link>
          <a href={bookingLinks.kakao} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full border px-6 font-semibold" style={{ borderColor: "var(--cta)", color: "var(--cta)" }}>
            {ko ? "카카오톡으로 이어서 이야기하기" : "Continue on KakaoTalk"}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-10">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <label className={label} htmlFor="story">
          {ko ? "1. 지금 어떤 마음인지 몇 줄만 적어 주세요" : "1. In a few lines, how are you feeling right now?"}
        </label>
        <textarea id="story" name="story" required rows={6} className={box} style={boxStyle}
          placeholder={ko ? "정리 안 된 말도 괜찮아요. 떠오르는 대로 적어 주세요." : "It doesn't need to be organized. Write whatever comes to mind."} />
      </div>

      <fieldset>
        <legend className={label}>{ko ? "2. 어떤 이야기를 하고 싶으세요? (여러 개 선택 가능)" : "2. What would you like to talk about? (choose any)"}</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => <Chip key={t.id} name="topic" value={t.id} type="checkbox">{ko ? t.ko : t.en}</Chip>)}
        </div>
      </fieldset>

      <fieldset>
        <legend className={label}>{ko ? "3. 상담은 누구와 받고 싶으세요?" : "3. Who would join the sessions?"}</legend>
        <div className="flex flex-wrap gap-2">
          {formats.map((f) => <Chip key={f.id} name="format" value={f.id} type="radio">{ko ? f.ko : f.en}</Chip>)}
        </div>
      </fieldset>

      <fieldset>
        <legend className={label}>{ko ? "4. 편한 상담 방식은?" : "4. Preferred way to meet?"}</legend>
        <div className="flex flex-wrap gap-2">
          {methods.map((m) => <Chip key={m.id} name="method" value={m.id} type="radio">{ko ? m.ko : m.en}</Chip>)}
        </div>
      </fieldset>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className={label} htmlFor="country">{ko ? "5. 지금 사는 곳" : "5. Where do you live?"}</label>
          <input id="country" name="country" required className={box} style={boxStyle} placeholder={ko ? "예: 독일 뮌헨" : "e.g. Munich, Germany"} />
        </div>
        <div>
          <label className={label} htmlFor="name">{ko ? "불러 드릴 이름 (닉네임도 괜찮아요)" : "Name or nickname"}</label>
          <input id="name" name="name" className={box} style={boxStyle} />
        </div>
        <div>
          <label className={label} htmlFor="email">{ko ? "6. 답장 받을 이메일" : "6. Email for my reply"}</label>
          <input id="email" name="email" type="email" required className={box} style={boxStyle} />
        </div>
        <div>
          <label className={label} htmlFor="messenger">{ko ? "카카오톡 ID·왓츠앱 (선택)" : "KakaoTalk ID / WhatsApp (optional)"}</label>
          <input id="messenger" name="messenger" className={box} style={boxStyle} />
        </div>
      </div>

      <div className="rounded-2xl p-5 text-sm leading-relaxed" style={{ backgroundColor: "var(--surface)", color: "var(--text-sec)" }}>
        <label className="flex gap-3 items-start cursor-pointer">
          <input type="checkbox" required className="mt-1 h-4 w-4 shrink-0" />
          <span>
            {ko
              ? "적어 주신 내용을 상담 안내를 위해서만 사용하는 것에 동의해요."
              : "I agree that what I share is used only to guide me to the right session."}
          </span>
        </label>
        <p className={hint}>
          {ko
            ? "이 상담은 심리치료나 정신과 치료가 아니에요. 지금 위급한 상황이라면 바로 112(독일·EU 응급번호)로 연락해 주세요."
            : "This is not psychotherapy or psychiatric treatment. If you are in crisis, call 112 (EU emergency number) right away."}
        </p>
      </div>

      {status === "error" && (
        <p className="text-sm" style={{ color: "#a33" }}>
          {ko ? "전송이 안 됐어요. 잠시 후 다시 시도하거나 " : "Something went wrong. Try again or email "}
          <a className="underline" href={`mailto:${intakeEmail}`}>{intakeEmail}</a>
          {ko ? "로 보내 주세요." : "."}
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="inline-flex min-h-14 w-full sm:w-auto items-center justify-center rounded-full px-10 text-base font-semibold text-white transition-opacity hover:opacity-85 disabled:opacity-50" style={{ backgroundColor: "var(--cta)" }}>
        {status === "sending" ? (ko ? "보내는 중…" : "Sending…") : ko ? "보내기" : "Send"}
      </button>
    </form>
  );
}
