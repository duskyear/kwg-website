import type { ChatLocale, PageType } from "@/types/chat";

export type ChatCopy = {
  title: string;
  launcherOpen: string;
  launcherClose: string;
  welcomeHome: string;
  welcomeProduct: string;
  welcomeContact: string;
  inputPlaceholder: string;
  send: string;
  leadFormTitle: string;
  leadFormBody: string;
  handoffTitle: string;
  handoffBody: string;
  messageLabel: string;
  nameLabel: string;
  emailLabel: string;
  companyLabel: string;
  phoneLabel: string;
  countryLabel: string;
  requirementLabel: string;
  cancel: string;
  submit: string;
  requestQuote: string;
  contactSales: string;
  sending: string;
  errorFallback: string;
  loading: string;
  quickActions: Record<PageType, readonly string[]>;
};

const EN: ChatCopy = {
  title: "AI assistant",
  launcherOpen: "Open AI assistant",
  launcherClose: "Close AI assistant",
  welcomeHome: "Need help with KWG?",
  welcomeProduct: "Need help with this product?",
  welcomeContact: "Tell me your requirement and I will route your inquiry.",
  inputPlaceholder: "Type your question...",
  send: "Send",
  leadFormTitle: "Leave your details",
  leadFormBody:
    "For quotation, delivery timeline, certification, or project-specific requirements, please leave your details and our team will follow up.",
  handoffTitle: "Let's continue by email",
  handoffBody:
    "We have routed your request to the team. If you need a quote or project follow-up, please leave your details.",
  messageLabel: "Message",
  nameLabel: "Name",
  emailLabel: "Email",
  companyLabel: "Company",
  phoneLabel: "Phone",
  countryLabel: "Country",
  requirementLabel: "Requirement",
  cancel: "Cancel",
  submit: "Submit",
  requestQuote: "Request a Quote",
  contactSales: "Contact Sales",
  sending: "Sending...",
  errorFallback: "Something went wrong. Please try again.",
  loading: "Thinking...",
  quickActions: {
    home: [
      "What products do you offer?",
      "Do you support OEM customization?",
      "How can I request a quote?",
    ],
    product: [
      "Is this product suitable for my project?",
      "Do you support customization?",
      "Can I request technical details?",
    ],
    contact: [
      "I want to request a quote",
      "How can I contact sales?",
      "What information should I provide?",
    ],
    quote: [
      "I want to request a quote",
      "How can I contact sales?",
      "What information should I provide?",
    ],
    other: [
      "What products do you offer?",
      "Do you support OEM customization?",
      "How can I request a quote?",
    ],
  },
};

const COPY: Record<ChatLocale, ChatCopy> = {
  en: EN,
  zh: {
    ...EN,
    title: "AI 助手",
    launcherOpen: "打开 AI 助手",
    launcherClose: "关闭 AI 助手",
    welcomeHome: "需要 KWG 的帮助吗？",
    welcomeProduct: "需要这款产品的帮助吗？",
    welcomeContact: "告诉我你的需求，我会帮你转接咨询。",
    inputPlaceholder: "请输入你的问题...",
    send: "发送",
    leadFormTitle: "留下你的信息",
    leadFormBody: "如果是报价、交期、认证或项目定制需求，请留下联系方式，我们会跟进。",
    handoffTitle: "我们将通过邮件继续",
    handoffBody: "你的请求已经转给团队。如果你需要报价或项目跟进，请留下你的信息。",
    messageLabel: "消息",
    nameLabel: "姓名",
    emailLabel: "邮箱",
    companyLabel: "公司",
    phoneLabel: "电话",
    countryLabel: "国家",
    requirementLabel: "需求说明",
    cancel: "取消",
    submit: "提交",
    requestQuote: "请求报价",
    contactSales: "联系销售",
    sending: "发送中...",
    errorFallback: "出了点问题，请重试。",
    loading: "思考中...",
  },
  de: {
    ...EN,
    title: "KI-Assistent",
    launcherOpen: "KI-Assistent öffnen",
    launcherClose: "KI-Assistent schließen",
    welcomeHome: "Brauchst du Hilfe zu KWG?",
    welcomeProduct: "Brauchst du Hilfe zu diesem Produkt?",
    welcomeContact: "Nenne mir deine Anforderungen und ich leite deine Anfrage weiter.",
    inputPlaceholder: "Frage eingeben...",
    send: "Senden",
    leadFormTitle: "Daten hinterlassen",
    leadFormBody:
      "Bei Angebot, Lieferzeit, Zertifizierung oder projektspezifischen Fragen bitte Kontaktdaten hinterlassen.",
    handoffTitle: "Wir melden uns per E-Mail",
    handoffBody:
      "Deine Anfrage wurde an das Team weitergeleitet. Für Angebot oder Projektfragen bitte Daten hinterlassen.",
    messageLabel: "Nachricht",
    nameLabel: "Name",
    emailLabel: "E-Mail",
    companyLabel: "Firma",
    phoneLabel: "Telefon",
    countryLabel: "Land",
    requirementLabel: "Anforderung",
    cancel: "Abbrechen",
    submit: "Senden",
    requestQuote: "Angebot anfragen",
    contactSales: "Vertrieb kontaktieren",
    sending: "Wird gesendet...",
    errorFallback: "Etwas ist schiefgelaufen. Bitte erneut versuchen.",
    loading: "Denke nach...",
  },
  pl: {
    ...EN,
    title: "Asystent AI",
    launcherOpen: "Otwórz asystenta AI",
    launcherClose: "Zamknij asystenta AI",
    welcomeHome: "Potrzebujesz pomocy z KWG?",
    welcomeProduct: "Potrzebujesz pomocy z tym produktem?",
    welcomeContact: "Opowiedz o swoich wymaganiach, a skieruję zapytanie dalej.",
    inputPlaceholder: "Wpisz pytanie...",
    send: "Wyślij",
    leadFormTitle: "Zostaw swoje dane",
    leadFormBody:
      "W sprawie wyceny, terminu dostawy, certyfikatów lub projektu zostaw dane kontaktowe.",
    handoffTitle: "Dokończymy przez e-mail",
    handoffBody:
      "Twoje zapytanie zostało przekazane zespołowi. Jeśli potrzebujesz oferty lub kontaktu projektowego, zostaw dane.",
    messageLabel: "Wiadomość",
    nameLabel: "Imię",
    emailLabel: "E-mail",
    companyLabel: "Firma",
    phoneLabel: "Telefon",
    countryLabel: "Kraj",
    requirementLabel: "Wymaganie",
    cancel: "Anuluj",
    submit: "Wyślij",
    requestQuote: "Poproś o ofertę",
    contactSales: "Kontakt z handlowcem",
    sending: "Wysyłanie...",
    errorFallback: "Coś poszło nie tak. Spróbuj ponownie.",
    loading: "Myślę...",
  },
};

export function getChatCopy(locale: ChatLocale) {
  return COPY[locale] ?? EN;
}

