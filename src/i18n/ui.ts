import { getRelativeLocaleUrl } from "astro:i18n";

export const languages = {
  ko: "한국어",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "ko";

export const ui = {
  ko: {
    "site.title": "이은성 경력서",
    "site.description": "웹 개발자 이은성의 경력과 교육 이력, 그리고 유용한 웹 도구 모음",
    "site.brand": "이은성 프로필",
    "nav.tools": "유용한 도구",
    "nav.language": "언어",
    "nav.breadcrumb": "현재 위치",

    "notFound.title": "페이지를 찾을 수 없습니다",
    "notFound.description": "주소가 바뀌었거나 없는 페이지입니다.",
    "notFound.home": "첫 페이지로 가기",

    "profile.experience": "실무경험",
    "profile.education": "교육이수",
    "profile.stack": "기술스택",
    "profile.role": "역할",

    "tools.title": "유용한 도구",
    "tools.description": "브라우저에서 바로 쓸 수 있는 도구들입니다. 파일은 서버로 전송되지 않습니다.",
    "tools.open": "열기",
    "tools.imageConverter.name": "이미지 변환",
    "tools.imageConverter.summary": "이미지를 원하는 해상도와 용량에 맞춰 JPEG로 변환합니다.",

    "converter.title": "이미지 변환",
    "converter.subtitle": "긴 변의 해상도와 목표 용량을 고른 뒤 JPEG로 변환합니다.",
    "converter.metaDescription": "이미지 해상도와 용량을 줄여 JPEG로 바꾸는 무료 도구. 브라우저 안에서만 처리되어 파일이 서버로 전송되지 않습니다.",
    "converter.chooseImage": "이미지 선택",
    "converter.dropHint": "또는 이미지를 여기로 끌어다 놓으세요",
    "converter.original": "원본",
    "converter.size": "용량",
    "converter.dimension": "해상도 (긴 변)",
    "converter.targetSize": "목표 용량 (MB)",
    "converter.start": "변환 시작",
    "converter.converting": "변환 중...",
    "converter.reset": "초기화",
    "converter.originalPreview": "원본 미리보기",
    "converter.originalAlt": "원본 이미지",
    "converter.previewEmpty": "이미지를 선택하면 미리보기가 표시됩니다.",
    "converter.output": "변환 결과",
    "converter.outputAlt": "변환된 이미지",
    "converter.outputEmpty": "변환된 이미지가 여기에 표시됩니다.",
    "converter.outputSize": "결과 용량",
    "converter.reduction": "감소율",
    "converter.increase": "원본보다 {percent}% 커짐",
    "converter.download": "파일 다운로드",
    "converter.status.converting": "{label} ({dimension}px), {mb} MB로 변환 중...",
    "converter.status.done": "변환 완료",
    "converter.error.targetSize": "목표 용량은 0 MB보다 커야 합니다.",
    "converter.error.unsupported": "지원하지 않는 이미지 포맷입니다. JPG, PNG, WebP, GIF, BMP만 가능합니다.",
    "converter.error.decode": "이미지 데이터를 해석하지 못했습니다.",
    "converter.error.encode": "이미지 변환에 실패했습니다.",
    "converter.error.tooComplex": "{mb} MB 안에 맞추기에는 파일이 너무 복잡합니다.",
    "converter.error.read": "파일을 읽지 못했습니다.",
    "converter.error.generic": "변환에 실패했습니다.",
  },
  en: {
    "site.title": "Eunsung Lee — Résumé",
    "site.description": "Work history and training of web developer Eunsung Lee, plus a set of handy web tools",
    "site.brand": "Eunsung Lee",
    "nav.tools": "Useful Tools",
    "nav.language": "Language",
    "nav.breadcrumb": "Breadcrumb",

    "notFound.title": "Page not found",
    "notFound.description": "This page has moved or does not exist.",
    "notFound.home": "Go to the home page",

    "profile.experience": "Work Experience",
    "profile.education": "Education & Training",
    "profile.stack": "Tech stack",
    "profile.role": "Role",

    "tools.title": "Useful Tools",
    "tools.description": "Tools that run right in your browser. Your files are never uploaded to a server.",
    "tools.open": "Open",
    "tools.imageConverter.name": "Image Conversion",
    "tools.imageConverter.summary": "Convert an image to JPEG at the resolution and file size you choose.",

    "converter.title": "Image Conversion",
    "converter.subtitle": "Select the longest-side dimension and target size, then convert to JPEG.",
    "converter.metaDescription": "Free tool that shrinks an image to the resolution and file size you choose and saves it as JPEG. It runs in your browser; nothing is uploaded.",
    "converter.chooseImage": "Choose Image",
    "converter.dropHint": "or drag and drop an image here",
    "converter.original": "Original",
    "converter.size": "Size",
    "converter.dimension": "Dimension (Longest Side)",
    "converter.targetSize": "Target Size (MB)",
    "converter.start": "Start Conversion",
    "converter.converting": "Converting...",
    "converter.reset": "Reset",
    "converter.originalPreview": "Original Preview",
    "converter.originalAlt": "Original image",
    "converter.previewEmpty": "Select an image to see a preview.",
    "converter.output": "Converted Output",
    "converter.outputAlt": "Converted image",
    "converter.outputEmpty": "Your converted image will appear here.",
    "converter.outputSize": "Output",
    "converter.reduction": "Reduction",
    "converter.increase": "{percent}% larger than the original",
    "converter.download": "Download File",
    "converter.status.converting": "Converting to {label} ({dimension}px), {mb} MB...",
    "converter.status.done": "Conversion complete",
    "converter.error.targetSize": "Target size must be greater than 0 MB.",
    "converter.error.unsupported": "Unsupported image format. Use JPG, PNG, WebP, GIF, or BMP.",
    "converter.error.decode": "Failed to decode the image.",
    "converter.error.encode": "Failed to encode the image.",
    "converter.error.tooComplex": "This file is too complex to process within {mb} MB.",
    "converter.error.read": "Failed to read the file.",
    "converter.error.generic": "Conversion failed.",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** Path of a page in the given language, e.g. ("en", "tools/") -> "/en/tools/". */
export function localePath(lang: Lang, path = ""): string {
  return getRelativeLocaleUrl(lang, path);
}

/** The current page's path with any locale prefix removed, e.g. "/en/tools/" -> "tools/". */
export function pathWithoutLocale(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (isLang(segments[0])) segments.shift();
  if (segments.length === 0) return "";
  return segments.join("/") + "/";
}

/** Every "converter.*" string for one language, for handing to the browser script. */
export function converterMessages(lang: Lang): Record<string, string> {
  return Object.fromEntries(
    Object.entries(ui[lang]).filter(([key]) => key.startsWith("converter.")),
  );
}
