export const profile = {
<<<<<<< HEAD
  name: "Md. Shihab Sarar",
  role: "Full-Stack Developer",
  tagline:
    "Recent CSE graduate from BRAC University building responsive web apps and ML projects with React, Node.js, and Python.",
  location: "Mohammadpur, Dhaka, Bangladesh",
  email: "shihabsarar8@gmail.com",
  phone: "+8801954984173",
  linkedin: "https://www.linkedin.com/in/md-shihab-sarar",
  github: "https://github.com/md-shihab-sarar",
  resume: "/Shihab-Sarar-Resume.pdf",
=======
  name: "Md.Shihab Sarar",
  role: "Full-Stack Developer",
  tagline:
    "Professional in building responsive web apps and ML projects with React, Node.js, and Python.",
  location: "Mohammadpur, Dhaka, Bangladesh",
  email: "shihabsarar8@gmail.com",
  phone: "+8801954984173",
  linkedin: "https://www.linkedin.com/in/md-shihab-sarar-a69222221/",
  github: "https://github.com/Sarar210019/",
  resume: "/Shihab-Sarar-Resume.pdf",
  image: "/profile1.jpg",
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
};

export const skillGroups: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["JavaScript", "Python", "C", "SQL", "Assembly", "Verilog"] },
  { label: "Web", items: ["React.js", "Node.js", "Express.js", "HTML", "CSS", "Tailwind", "Postman"] },
  { label: "Databases", items: ["MongoDB", "MySQL"] },
  { label: "Tools", items: ["Git", "GitHub", "LaTeX", "Google Colab", "Kaggle", "Quartus"] },
  { label: "Focus", items: ["API Integration", "AI Integration", "Debugging", "System Analysis"] },
];

export type Project = {
  title: string;
  blurb: string;
  bullets: string[];
  tech: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "Medzy — Medicine Availability Tracker",
    blurb: "Responsive web platform to locate medical services and check medicine availability in real time.",
    bullets: [
      "Built frontend features and integrated REST APIs for secure auth and live data.",
      "Improved reliability through systematic debugging and performance tuning.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Leaflet.js", "Tailwind"],
<<<<<<< HEAD
    links: [{ label: "GitHub", href: "https://github.com/md-shihab-sarar" }],
=======
    links: [{ label: "Live Demo", href: "https://medzy-healthtracker.onrender.com" }, { label: "GitHub", href: "https://github.com/Sarar210019/Medzy-Project-CSE400" }],
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
  },
  {
    title: "3D Space Shooter Game",
    blurb: "A 3D space shooter with enemy AI, progressive difficulty, collision detection, and scoring.",
    bullets: [
      "Designed custom 3D models and procedurally generated environments.",
      "Optimized game logic with object-oriented programming.",
    ],
    tech: ["Python", "OpenGL"],
<<<<<<< HEAD
    links: [{ label: "GitHub", href: "https://github.com/md-shihab-sarar" }],
=======
    links: [{ label: "GitHub", href: "https://github.com/Sarar210019/3D-Space-Shooter-Game" }],
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
  },
  {
    title: "Brain Tumor MRI Segmentation",
    blurb: "Custom U-Net and Attention U-Net models for precise brain tumor segmentation.",
    bullets: [
      "Built preprocessing pipelines with OpenCV and Albumentations.",
      "Trained with Dice-BCE loss + AdamW; reached 0.48 Val Dice and 0.33 mIoU.",
    ],
    tech: ["PyTorch", "Python", "NumPy", "Pandas"],
<<<<<<< HEAD
    links: [{ label: "Colab", href: "#" }, { label: "GitHub", href: "https://github.com/md-shihab-sarar" }],
=======
    links: [{ label: "Google", href: "https://colab.research.google.com/drive/1XPCF-jvTmO280hawr0lUEPU7tlc_-jwc?usp=sharing" }, { label: "GitHub", href: "https://github.com/Sarar210019/Brain-Tumor-MRI-Image-Classification-Segmentation" }],
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
  },
  {
    title: "Depression Severity Predictor",
    blurb: "ML classifier predicting depression severity from 1,900+ user records.",
    bullets: [
      "Compared Neural Nets, Decision Trees, and KNN with full preprocessing.",
      "Best MLP reached ~90% accuracy and 0.99 AUC.",
    ],
    tech: ["Python", "scikit-learn", "NumPy", "Pandas"],
<<<<<<< HEAD
    links: [{ label: "Colab", href: "#" }, { label: "GitHub", href: "https://github.com/md-shihab-sarar" }],
=======
    links: [{ label: "Colab", href: "https://colab.research.google.com/drive/12eTK863uQA8ZGF2uXi3pikn2-3LpwDp2?usp=sharing" }, { label: "GitHub", href: "https://github.com/Sarar210019/Depression-Severity-Predictor" }],
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
  },
];

export const experience = [
  {
    org: "BRAC University Entrepreneurship Development Forum",
    role: "Assistant Director",
    period: "Jun 2023 — Feb 2025",
    points: [
      "Directed 5+ major events end-to-end including Entrepreneur's Fest 3.0 and Eid Bazar.",
      "Led a 100+ member cross-functional team using Excel for delegation and tracking.",
      "Supported logistics for the 500+ attendee BRAC University Career Fair 2024.",
    ],
  },
  {
    org: "GAO Tek Inc.",
    role: "Team Leader, Uploading Team",
    period: "Sep 2023 — Dec 2023",
    points: [
      "Managed a remote team of 30+ via Microsoft Teams.",
      "Strengthened leadership, time management, and communication skills.",
    ],
  },
  {
    org: "Josephite Math Club",
    role: "Executive Member",
    period: "Jul 2018 — Nov 2019",
    points: [
      "Coordinated decorations and exam logistics for 500+ Olympiad participants.",
    ],
  },
];

export const education = [
  {
    school: "BRAC University, Dhaka",
    degree: "B.Sc. in Computer Science and Engineering",
    period: "Graduating Jun 2026",
    detail: "CGPA 3.00 / 4.00",
  },
  {
    school: "Saint Joseph Higher Secondary School, Dhaka",
    degree: "Higher Secondary School Certificate",
    period: "2020",
    detail: "GPA 5.00 / 5.00",
  },
  {
<<<<<<< HEAD
    school: "Gaibandha Govt. Boys' High School",
=======
    school: "Gaibandha Govt. Boys' High School, Gaibandha",
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
    degree: "Senior Secondary School Certificate",
    period: "2018",
    detail: "GPA 5.00 / 5.00",
  },
];

export const navItems = [
<<<<<<< HEAD
  { id: "about", label: "about" },
  { id: "skills", label: "skills" },
  { id: "projects", label: "projects" },
  { id: "experience", label: "experience" },
  { id: "education", label: "education" },
  { id: "contact", label: "contact" },
=======
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
];