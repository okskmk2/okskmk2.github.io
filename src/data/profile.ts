import type { IconName } from "../components/icons";
import type { Lang } from "../i18n/ui";

/** Text in both languages, or a plain string that reads the same in both. */
export type Text = string | Record<Lang, string>;

export function localize(text: Text, lang: Lang): string {
  return typeof text === "string" ? text : text[lang];
}

export interface Contact {
  icon: IconName;
  text: Text;
  href?: string;
}

export interface Entry {
  title: Text;
  period: Text;
  /** Paragraphs. May contain inline HTML (e.g. <span title>). */
  description: Text[];
  stack?: Text;
  role?: Text;
}

export const intro: { name: Text; headline: Text; summary: Text; motto: Text } = {
  name: { ko: "이은성", en: "Eunsung Lee" },
  headline: { ko: "웹 개발자", en: "Web Developer" },
  summary: {
    ko: "2016년부터 금융, 반도체, 통신, 전자 분야의 웹 서비스를 개발하고 운영해 왔습니다. Vue.js, React, Next.js 프론트엔드와 Java/Spring, Python 백엔드를 함께 다루며, 두 프로젝트에서 개발팀장을 맡았습니다.",
    en: "Building and running web services for finance, semiconductor, telecom, and electronics companies since 2016. Works across Vue.js, React, and Next.js on the frontend and Java/Spring and Python on the backend, and has led the development team on two projects.",
  },
  motto: {
    ko: "읽기 쉬운 사이트가 가장 좋은 사이트이다.",
    en: "The best website is the one that is easiest to read.",
  },
};

export const contacts: Contact[] = [
  { icon: "home", text: { ko: "한국 부천시", en: "Bucheon, South Korea" } },
  { icon: "mail", text: "eunsung.lee@baeun.com", href: "mailto:eunsung.lee@baeun.com" },
  { icon: "github", text: "github.com/okskmk2", href: "https://github.com/okskmk2" },
];

const role = {
  operations: { ko: "운영", en: "Operations" },
  publishing: { ko: "퍼블리싱", en: "UI publishing" },
  frontend: { ko: "프론트엔드", en: "Frontend" },
  development: { ko: "개발", en: "Development" },
  teamLead: { ko: "개발팀장", en: "Development team lead" },
  designAndDevelopment: { ko: "설계, 개발", en: "Design, development" },
  developmentAndOperations: { ko: "개발, 운영", en: "Development, operations" },
  fullCycle: { ko: "설계, 개발, 운영", en: "Design, development, operations" },
} satisfies Record<string, Text>;

export const experience: Entry[] = [
  {
    title: { ko: "SK이노베이션 MLOps 프로젝트", en: "SK Innovation MLOps Project" },
    period: { ko: "2026-09 ~ 현재", en: "2026-09 ~ Present" },
    description: [
      {
        ko: "머신러닝 모델의 개발, 배포, 모니터링, 재학습 과정을 표준화하고 자동화하는 MLOps 프로젝트에서 AI를 통한 업무 자동화 프로세스를 설계하고 개발하고 있습니다.",
        en: "Designing and developing AI-driven workflow automation for an MLOps project, which standardizes and automates how machine-learning models are developed, deployed, monitored, and retrained.",
      },
    ],
    stack: "Vue.js, Python, Databricks",
    role: role.designAndDevelopment,
  },
  {
    title: { ko: "SK텔레콤 MAMF 프로젝트", en: "SK Telecom MAMF Project" },
    period: "2024-11 ~ 2026-09",
    description: [
      {
        ko: "SK텔레콤 마케터가 사용하는 AI 프레임워크(MNO AI Marketing Framework)를 운영하며, AI 에이전트 채팅 UI를 개발하고 MicroStrategy 리포트를 관리하였습니다.",
        en: "Operated the AI framework used by SK Telecom marketers (MNO AI Marketing Framework), developed its AI agent chat UI, and managed MicroStrategy reports.",
      },
    ],
    stack: "Next.js, MicroStrategy, Power BI",
    role: role.developmentAndOperations,
  },
  {
    title: { ko: "SK이노베이션 위더스 프로젝트", en: "SK Innovation Withus Project" },
    period: "2021-02 ~ 2024-02",
    description: [
      {
        ko: "물성예측을 위한 인공지능 기계학습 플랫폼을 운영하였습니다.",
        en: "Operated an AI and machine-learning platform for predicting material properties.",
      },
    ],
    stack: "Vue.js, Python, pandas, MariaDB, Redis, Azure, Kubernetes",
    role: role.operations,
  },
  {
    title: {
      ko: "LG전자 냉장고 매장앱 접근성 보완 퍼블리싱",
      en: "LG Electronics Refrigerator In-Store App: Accessibility Publishing",
    },
    period: "2021-11 ~ 2021-12",
    description: [
      {
        ko: "키보드 조작 지원, 시맨틱 태그로 교체작업, 사용성 강화를 위한 UI 재정비 작업",
        en: "Added keyboard navigation, moved the markup to semantic tags, and reworked the UI for better usability.",
      },
    ],
    stack: "Vue.js, Sass",
    role: role.publishing,
  },
  {
    title: { ko: "LG전자 담다 프로젝트", en: "LG Electronics DAMDA Project" },
    period: "2021-09 ~ 2021-10",
    description: [
      {
        ko: "전자제품 API 도큐먼트 퍼블리싱 작업을 하였습니다.",
        en: "Built the pages for the consumer-electronics API documentation.",
      },
    ],
    stack: "Vue.js",
    role: role.frontend,
  },
  {
    title: { ko: "LG전자 퀵헬프 웹프로젝트", en: "LG Electronics Quick Help Web Project" },
    period: "2020-12 ~ 2021-02",
    description: [
      {
        ko: "LG전자 퀵헬프에서 인증 모듈을 구현하였습니다.",
        en: "Implemented the authentication module for LG Electronics Quick Help.",
      },
    ],
    stack: "Java, Spring Security, JWT, Redis, Oracle",
    role: role.development,
  },
  {
    title: {
      ko: "삼성 녹스팀즈 웹클라이언트 운영개발",
      en: "Samsung Knox Teams Web Client Development",
    },
    period: "2020-06 ~ 2020-12",
    description: [
      {
        ko: "삼성SDS에서 그룹웨어 웹 클라이언트를 개발 운영하였습니다.",
        en: "Developed and maintained the groupware web client at Samsung SDS.",
      },
    ],
    stack: "React, WebSocket",
    role: role.teamLead,
  },
  {
    title: {
      ko: "고려대학교 인공지능 연구소 프로젝트",
      en: "Korea University AI Research Institute Project",
    },
    period: "2019-11 ~ 2019-12",
    description: [
      {
        ko: "인공지능 컴퓨터 비전을 통해 휴머노이드 로봇 개발에 참여하였습니다.",
        en: "Took part in developing a humanoid robot using AI computer vision.",
      },
    ],
    stack: { ko: "Python, 컴퓨터 비전", en: "Python, computer vision" },
    role: role.development,
  },
  {
    title: { ko: "바은 자기개발SNS 프로젝트", en: "Baeun Self-Development SNS Project" },
    period: "2019-07 ~ 2020-06",
    description: [
      {
        ko: "글로벌 공동목표 관리 플랫폼 웹서비스를 개발하였습니다.",
        en: "Developed a web service for managing shared goals with people around the world.",
      },
    ],
    stack: "Spring Boot, JSP, MariaDB",
    role: role.teamLead,
  },
  {
    title: { ko: "SK하이닉스 인프라 유지보수", en: "SK hynix Infrastructure Maintenance" },
    period: "2018-01 ~ 2019-07",
    description: [
      {
        ko: 'IBM <span title="대규모 부하분산 시스템">LSF</span> 시스템을 파이썬으로 웹, API서버로 확장하였습니다. 개발한 서비스를 국내 2대 서버, 해외 4대 서버를 운영하였습니다.',
        en: 'Extended the IBM <span title="Large-scale workload management system">LSF</span> system into a web and API server with Python, and ran the service on 2 servers in Korea and 4 overseas.',
      },
    ],
    stack: "Oracle SQL, MySQL, LSF Python API, Django, Java",
    role: role.fullCycle,
  },
  {
    title: { ko: "한화생명 온슈어 웹프로젝트", en: "Hanwha Life OnSure Web Project" },
    period: "2017-09 ~ 2017-11",
    description: [
      {
        ko: "자바 스프링과 JSP를 사용하여 배치시스템을 개발하고, 해피콜 개발, 카카오링크 연동을 하였습니다. SQL Server를 사용하였습니다.",
        en: "Built a batch system with Java Spring and JSP, developed the customer happy-call feature, and integrated KakaoLink, on SQL Server.",
      },
    ],
    stack: "SQL Server, Java, Spring MVC",
    role: role.development,
  },
  {
    title: { ko: "아트투게더", en: "ArtTogether" },
    period: "2017-07 ~ 2017-09",
    description: [
      {
        ko: "스타트업 초기 기술 로드맵과 자바 스프링을 사용하여 프로토타입의 웹 사이트를 개발하였습니다. MariaDB를 사용하였습니다. 자료 수집을 위해 웹크롤링 작업도 병행하였습니다.",
        en: "Set the startup's early technical roadmap and built a prototype website with Java Spring and MariaDB. Also wrote web crawlers to collect data.",
      },
    ],
    stack: "MariaDB, Java, Spring MVC",
    role: role.fullCycle,
  },
  {
    title: { ko: "농협 IFRS9 구축", en: "NongHyup IFRS 9 Implementation" },
    period: "2016-09 ~ 2017-05",
    description: [
      {
        ko: "농협 자체 화면 개발도구로 화면을 개발하였고 서버 환경에서 C언어로 회계업무로직을 개발하였습니다. Oracle SQL을 사용하였습니다.",
        en: "Built screens with NongHyup's in-house UI tool and wrote the accounting business logic in C on the server, with Oracle SQL.",
      },
    ],
    stack: {
      ko: "Oracle SQL, JScript(이지빌더), ProFrame C",
      en: "Oracle SQL, JScript (EasyBuilder), ProFrame C",
    },
    role: role.development,
  },
  {
    title: {
      ko: "농협 핀테크 오픈 API 플랫폼 고도화",
      en: "NongHyup Fintech Open API Platform Upgrade",
    },
    period: "2016-04 ~ 2016-09",
    description: [
      {
        ko: "자바를 이용하여 핀테크 오픈 API를 개발하였습니다. 신용카드결재API, 제휴기관API를 개발하였습니다.",
        en: "Developed fintech open APIs in Java, including the credit card payment API and the partner institution API.",
      },
    ],
    stack: "Java, JSP",
    role: role.development,
  },
];

export const education: Entry[] = [
  {
    title: { ko: "디자인툴 피그마 과정", en: "Figma Design Course" },
    period: "2023-02 ~ 2023-04",
    description: [
      {
        ko: "웹 디자인, 앱 디자인 툴인 피그마를 활용하여 디자인을 배우는 과정",
        en: "A course on web and app design using Figma.",
      },
    ],
  },
  {
    title: "Pirple Android 101",
    period: "2020-04",
    description: [
      {
        ko: "Pirple.com 안드로이드 앱 개발 기초 과정 수료 (Certificate of Completion)",
        en: "Completed Pirple.com's introductory Android app development course (Certificate of Completion).",
      },
    ],
  },
  {
    title: { ko: "웹기획 고급과정", en: "Advanced Web Planning Course" },
    period: "2018-12",
    description: [
      {
        ko: "기획, 사용자조사, UI/UX기획, 제안서, 견적서 작성법, 프로젝트 관리 실무과정",
        en: "Hands-on course in planning, user research, UI/UX planning, writing proposals and estimates, and project management.",
      },
    ],
  },
  {
    title: { ko: "Angular 5 개발과정", en: "Angular 5 Development Course" },
    period: "2018-04",
    description: [
      {
        ko: "Angular 5 프론트엔드개발 32시간 수료",
        en: "Completed 32 hours of Angular 5 frontend development.",
      },
    ],
  },
  {
    title: {
      ko: "한국인터넷진흥원 핀테크 서비스개발",
      en: "KISA Fintech Service Development",
    },
    period: "2017-07",
    description: [
      {
        ko: "핀테크 웹서비스 개발 사례연구 및 프로젝트 리딩",
        en: "Case studies in fintech web service development, and project leadership.",
      },
    ],
  },
  {
    title: {
      ko: "방송통신대학교 컴퓨터과학과",
      en: "Korea National Open University, Computer Science",
    },
    period: "2014 ~ 2018",
    description: [
      {
        ko: "주요 이수과목 : 소프트웨어 공학, 데이터베이스 설계",
        en: "Key courses: software engineering, database design",
      },
    ],
  },
  {
    title: {
      ko: "정보처리산업기사",
      en: "Industrial Engineer Information Processing (national certification)",
    },
    period: "2016-04",
    description: [
      {
        ko: "주요 내용 : 알고리즘, 데이터베이스 구조, 네트워크 보안",
        en: "Covers: algorithms, database structure, network security",
      },
    ],
  },
  {
    title: { ko: "중앙처리컴퓨터학원", en: "Jungang Computer Academy" },
    period: "2015-10 ~ 2016-04",
    description: [
      { ko: "수석 수료", en: "Graduated at the top of the class" },
      {
        ko: "주요 이수기술 : Oracle SQL, Java, JavaScript, Android",
        en: "Key skills: Oracle SQL, Java, JavaScript, Android",
      },
    ],
  },
];
