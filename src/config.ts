export const siteConfig = {
  name: "이현우",
  title: "컴퓨터융합학부 재학생",
  description: "이현우의 포트폴리오",
  accentColor: "#1d4ed8",
  social: {
    email: "hwlee1060@gmail.com",
    linkedin: "https://www.linkedin.com/in/hyeonwoo-lee03/",
    github: "https://github.com/hyeon5702",
  },
  aboutMe:
    "충남대 컴퓨터융합학부 전공이며 아주대 사이버보안을 부전공하는 3학년입니다. 공격을 막는 서비스를 만들다 그 너머의 악성 코드가 궁금해져, 지금은 PLAS 연구실에서 리버스 엔지니어링을 공부하고 있습니다.",
  skills: ["Python", "Java", "C", "Docker"],
  projects: [
    {
      name: "LinkGuard",
      description:
        "공공기관 폐기 도메인 재등록으로 옛 게시물 링크가 도박·피싱 사이트로 연결되는 것을 탐지·차단하는 시스템 (2026 개발보안 경진대회 우수상)",
      link: "https://youtu.be/--tPCDbNEpE",
      skills: ["Python", "FastAPI", "PostgreSQL", "Docker Compose", "GitHub Actions", "Semgrep", "Bandit"],
    },
    {
      name: "KoraReguard: Defending Korean Text-to-Image Safety Filters",
      description:
        "한국어 T2I 안전 필터가 희귀 표현을 놓치는 원인을 분석한 ICCE-Asia 논문의 공동 저자로, 방어 파트를 맡았습니다. 의미 정규화로 희귀 표현 구간의 차단 실패를 27.8~32.0%p 줄였습니다. 청크 분할은 통과 기준을 미리 등록해 검증했고, 실패 원인이 신호 부족이 아니라 집계 방식에 있음을 밝혔습니다.",
      skills: ["Python", "PyTorch", "Hugging Face Transformers"],
    },
  ],
  experience: [
    {
      company: "Tech Company",
      title: "Senior Software Engineer",
      dateRange: "Jan 2022 - Present",
      bullets: [
        "Led development of microservices architecture serving 1M+ users",
        "Reduced API response times by 40% through optimization",
        "Mentored team of 5 junior developers",
      ],
    },
    {
      company: "Startup Inc",
      title: "Full Stack Developer",
      dateRange: "Jun 2020 - Dec 2021",
      bullets: [
        "Built and launched MVP product from scratch using React and Node.js",
        "Implemented CI/CD pipeline reducing deployment time by 60%",
        "Collaborated with product team to define technical requirements",
      ],
    },
    {
      company: "Digital Agency",
      title: "Frontend Developer",
      dateRange: "Aug 2018 - May 2020",
      bullets: [
        "Developed responsive web applications for 20+ clients",
        "Improved site performance scores by 35% on average",
        "Introduced modern JavaScript frameworks to legacy codebases",
      ],
    },
  ],
  education: [
    {
      school: "University Name",
      degree: "Bachelor of Science in Computer Science",
      dateRange: "2014 - 2018",
      achievements: [
        "Graduated Magna Cum Laude with 3.8 GPA",
        "Dean's List all semesters",
        "President of Computer Science Club",
      ],
    },
    {
      school: "Online Platform",
      degree: "Full Stack Development Certificate",
      dateRange: "2019",
      achievements: [
        "Completed 500+ hours of coursework",
        "Built 10+ portfolio projects",
        "Specialized in React and Node.js",
      ],
    },
  ],
};
