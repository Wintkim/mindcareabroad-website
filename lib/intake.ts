import { contactLinks } from "./content";

// 사전 질문지(/start) 설정
// WEB3FORMS_ACCESS_KEY: web3forms.com 에서 이메일(mindcare.abroad@gmail.com)을 넣으면 메일로 오는 공개용 키.
// 비어 있으면 "보내기"를 눌렀을 때 방문자의 메일 앱이 열리고, 답변이 미리 채워진 메일을 보내게 됩니다.
// 키를 넣으면 페이지 안에서 바로 전송되고, 답변이 위 이메일로 도착합니다.
export const WEB3FORMS_ACCESS_KEY = "";

export const intakeEmail = contactLinks.email;

export const topics = [
  { id: "lonely", ko: "해외살이 외로움·지침", en: "Loneliness or exhaustion abroad" },
  { id: "relationship", ko: "관계·연애", en: "Relationships or dating" },
  { id: "intercultural", ko: "국제커플·부부", en: "Intercultural couple" },
  { id: "self", ko: "자존감·감정 정리", en: "Self-worth or sorting out feelings" },
  { id: "direction", ko: "일·삶의 방향", en: "Work or life direction" },
  { id: "unsure", ko: "잘 모르겠어요", en: "I'm not sure yet" },
] as const;

export const methods = [
  { id: "zoom", ko: "Zoom (화상)", en: "Zoom (video)" },
  { id: "phone", ko: "전화", en: "Phone" },
  { id: "chat", ko: "카카오톡·왓츠앱", en: "KakaoTalk / WhatsApp" },
  { id: "any", ko: "아직 모르겠어요", en: "Not sure yet" },
] as const;

export const formats = [
  { id: "individual", ko: "혼자", en: "Just me" },
  { id: "couple", ko: "파트너와 함께", en: "With my partner" },
  { id: "unsure", ko: "아직 모르겠어요", en: "Not sure yet" },
] as const;
