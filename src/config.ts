export const siteConfig = {
  name: "이현우",
  title: "컴퓨터융합학부 재학생",
  description: "충남대 컴퓨터융합학부 · 사이버보안 부전공 이현우의 포트폴리오. 보안 프로젝트, 논문, 수상 경력",
  accentColor: "#1d4ed8",
  social: {
    email: "hwlee1060@gmail.com",
    linkedin: "https://www.linkedin.com/in/hyeonwoo-lee03/",
    github: "https://github.com/hyeon5702",
  },
  aboutMe:
    "충남대 컴퓨터융합학부 전공이며 사이버보안을 부전공하는 3학년입니다. 공격을 막는 서비스를 만들다 그 너머의 악성 코드가 궁금해져, 지금은 PLAS 연구실에서 리버스 엔지니어링을 공부하고 있습니다.",
  skills: ["Python", "Java", "C", "x86-64 Assembly", "GDB", "Docker"],
  projects: [
    {
      name: "LinkGuard",
      description:
        "공공기관 폐기 도메인 재등록으로 옛 게시물 링크가 도박·피싱 사이트로 연결되는 것을 탐지·차단하는 시스템 (제13회 SW 개발보안 경진대회 우수상). CI 파이프라인·Semgrep 규칙 작성과 49개 항목 보안 점검을 담당했습니다.",
      link: "https://youtu.be/--tPCDbNEpE",
      linkLabel: "시연 영상",
      repo: "https://github.com/Ktae426/retired-link-monitor",
      skills: ["Python", "FastAPI", "PostgreSQL", "Docker Compose", "GitHub Actions", "Semgrep", "Bandit"],
    },
    {
      name: "KoraReguard: Defending Korean Text-to-Image Safety Filters",
      description:
        "한국어 T2I 안전 필터가 희귀 표현을 놓치는 원인을 분석한 ICCE-Asia 논문의 공동 저자로, 방어 파트를 맡았습니다. 의미 정규화로 희귀 표현 구간의 차단 실패를 27.8~32.0%p 줄였습니다.",
      link: "/poster_icce_Asia.pdf",
      linkLabel: "포스터",
      repo: "https://github.com/rlaxodnr123/korareguard-t2i",
      skills: ["Python", "PyTorch", "Hugging Face Transformers"],
    },
  ],
  experience: [
    {
      company: "충남대학교 프로그래밍언어 연구실 (PLAS)",
      title: "학부연구생",
      dateRange: "2026.09 - 현재",
      bullets: [
        "『Mastering Reverse Engineering』 스터디로 바이너리 분석과 리버스 엔지니어링 기초 학습",
        "학습한 내용을 정리해 연구실 세미나에서 발표",
      ],
    },
    {
      company: "University of Illinois Urbana-Champaign (충남대 글로벌인재프로그램)",
      title: "해외 연수",
      dateRange: "2026.07 - 2026.08",
      bullets: [
        "AI Diffusion 모델 현지 수업 수강",
      ],
    },
    {
      company: "Arizona State University (충남대 CNU-ASU pwn.college 교류 프로그램)",
      title: "해외 연수 · Winter Security Workshop",
      dateRange: "2026.01",
      bullets: [
        "pwn.college Binary Exploitation: Intermediate 과정 수료",
        "어셈블리·셸코드 작성, 바이너리 리버싱, 메모리 오염 취약점, ROP 실습 문제 풀이",
      ],
    },
  ],
  education: [
    {
      school: "충남대학교",
      degree: "컴퓨터융합학부 (사이버보안 부전공)",
      dateRange: "2022.03 - 2028.02 (졸업 예정)",
      achievements: ["GPA 3.88 / 4.5 (Major 4.09 / 4.5)"],
    },
  ],
  honors: [
    {
      category: "Publications",
      items: [
        "A Survey on Evaluation Methods for Voice Phishing Detection — WISA 2026 Poster, 제1저자",
        "Beyond Truncation: Filter–Generator Token Mismatch in Korean T2I Safety Pipelines — IEEE/IEIE ICCE-Asia 2026 Poster, 방어 파트 담당",
      ],
    },
    {
      category: "Awards",
      items: [
        "2026년 제13회 소프트웨어(SW) 개발보안 경진대회 우수상 (한국정보보호학회 회장상)",
        "2026 ARGOS 지역사회 문제해결 해커톤 (SOGRA) 장려상",
      ],
    },
    {
      category: "Certifications",
      items: ["pwn.college Binary Exploitation: Intermediate (ASU, 2026.01)", "SQLD", "OPIc IM2"],
    },
  ],
};
