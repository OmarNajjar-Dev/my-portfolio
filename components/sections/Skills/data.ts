export interface Skills {
  name: string;
  src: string;
}

export interface SkillsSectionData {
  title: string;
  description: string;
  skills: Skills[];
}

export const skillsData: SkillsSectionData = {
  title: "Skills",
  description:
    "I build modern, responsive, and bilingual (AR/EN) web applications using React, Next.js, TypeScript, Tailwind CSS, and shadcn/ui, backed by strong HTML5, CSS3, and JavaScript fundamentals and Feature-Sliced Design (FSD). I also have hands-on experience integrating REST and Odoo APIs, working knowledge of PHP, MySQL, Python, Java, C, and Data Structures & Algorithms, and use Git, GitHub, and Vercel in my daily workflow.",
  skills: [
    { name: "HTML5", src: "/icons/html-logo.svg" },
    { name: "CSS3", src: "/icons/css-logo.svg" },
    { name: "JavaScript", src: "/icons/javascript-logo.svg" },
    { name: "TypeScript", src: "/icons/typescript-logo.svg" },
    { name: "React", src: "/icons/react-logo.svg" },
    { name: "Next.js", src: "/icons/nextjs-logo.svg" },
    { name: "Tailwind CSS", src: "/icons/tailwind-css-logo.svg" },
    { name: "PHP", src: "/icons/php-logo.svg" },
    { name: "MySQL", src: "/icons/mysql-logo.svg" },
    { name: "Python", src: "/icons/python-logo.svg" },
    { name: "Java", src: "/icons/java-logo.svg" },
    { name: "C", src: "/icons/c-logo.svg" },
    { name: "Git", src: "/icons/git-logo.svg" },
    { name: "GitHub", src: "/icons/github-logo.svg" },
  ],
} as const;

// Legacy export for backward compatibility
export const skills = skillsData.skills;
