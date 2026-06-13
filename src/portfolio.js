/* Rithwik Goke — Portfolio config */

// Website related settings
const settings = {
  isSplash: false, // Land directly on Home.
};

//SEO Related settings
const seo = {
  title: "Rithwik Goke's Portfolio",
  description:
    "Full Stack Developer & AI/ML enthusiast building intelligent, user-centric web experiences. MS Information Systems at Northeastern University.",
  og: {
    title: "Rithwik Goke Portfolio",
    type: "website",
    url: "https://rithwikgoke.vercel.app/", // TODO: set real deployed URL
  },
};

//Home Page
const greeting = {
  title: "Rithwik Goke",
  logo_name: "RithwikGoke",
  nickname: "",
  subTitle:
    "Full Stack Developer and AI/ML enthusiast from India. Currently pursuing my Master's in Information Systems at Northeastern University, Boston. I build intelligent systems and modern web applications, bridging beautiful interfaces with powerful backends.",
  resumeLink: "", // TODO: add a public resume PDF link (Google Drive view link)
  portfolio_repository: "https://github.com/", // TODO: real repo URL
  githubProfile: "https://github.com/", // TODO: real GitHub username URL
};

const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/", // TODO: real GitHub username
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/rithwikvarma/",
    fontAwesomeIcon: "fa-linkedin-in",
    backgroundColor: "#0077B5",
  },
  {
    name: "Gmail",
    link: "mailto:goke.r@northeastern.edu",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
  {
    name: "X-Twitter",
    link: "https://twitter.com/", // TODO: real handle (remove this block if none)
    fontAwesomeIcon: "fa-x-twitter",
    backgroundColor: "#000000",
  },
];

const skills = {
  data: [
    {
      title: "AI / ML Engineering",
      fileName: "DataScienceImg",
      skills: [
        "⚡ Building AI-powered applications with LLMs, RAG architectures and NLP pipelines",
        "⚡ Developing data-driven solutions using Python and modern ML frameworks",
        "⚡ Experimenting with LangChain, Hugging Face and fast-inference APIs like GROQ",
      ],
      softwareSkills: [
        {
          skillName: "Python",
          fontAwesomeClassname: "ion-logo-python",
          style: { color: "#3776AB" },
        },
        {
          skillName: "LangChain",
          fontAwesomeClassname: "simple-icons:langchain",
          style: { color: "#1C3C3C" },
        },
        {
          skillName: "Hugging Face",
          fontAwesomeClassname: "simple-icons:huggingface",
          style: { color: "#FFD21E" },
        },
        {
          skillName: "scikit-learn",
          fontAwesomeClassname: "simple-icons:scikitlearn",
          style: { color: "#F7931E" },
        },
        {
          skillName: "pandas",
          fontAwesomeClassname: "simple-icons:pandas",
          style: { color: "#150458" },
        },
        {
          skillName: "Streamlit",
          fontAwesomeClassname: "simple-icons:streamlit",
          style: { color: "#FF4B4B" },
        },
      ],
    },
    {
      title: "Full Stack Development",
      fileName: "FullStackImg",
      skills: [
        "⚡ Building responsive, performant front ends with React and Next.js",
        "⚡ Developing application backends in Node, Django and Flask",
        "⚡ Working across relational and NoSQL databases and deploying to the cloud",
      ],
      softwareSkills: [
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: { backgroundColor: "#000000", color: "#F7DF1E" },
        },
        {
          skillName: "TypeScript",
          fontAwesomeClassname: "simple-icons:typescript",
          style: { color: "#3178C6" },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: { color: "#61DAFB" },
        },
        {
          skillName: "Next.js",
          fontAwesomeClassname: "simple-icons:nextdotjs",
          style: { color: "#000000" },
        },
        {
          skillName: "NodeJS",
          fontAwesomeClassname: "devicon-plain:nodejs-wordmark",
          style: { color: "#339933" },
        },
        {
          skillName: "Django",
          fontAwesomeClassname: "simple-icons:django",
          style: { color: "#092E20" },
        },
        {
          skillName: "Flask",
          fontAwesomeClassname: "simple-icons:flask",
          style: { color: "#000000" },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: { color: "#336791" },
        },
        {
          skillName: "MongoDB",
          fontAwesomeClassname: "simple-icons:mongodb",
          style: { color: "#47A248" },
        },
        {
          skillName: "AWS",
          fontAwesomeClassname: "simple-icons:amazonaws",
          style: { color: "#FF9900" },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: { color: "#1488C6" },
        },
        {
          skillName: "Git",
          fontAwesomeClassname: "simple-icons:git",
          style: { color: "#F05032" },
        },
        {
          skillName: "Tailwind CSS",
          fontAwesomeClassname: "simple-icons:tailwindcss",
          style: { color: "#38BDF8" },
        },
      ],
    },
  ],
};

// Education Page — competitive coding profiles (TODO: real profile links or remove)
const competitiveSites = {
  competitiveSites: [
    {
      siteName: "LeetCode",
      iconifyClassname: "simple-icons:leetcode",
      style: { color: "#F79F1B" },
      profileLink: "https://leetcode.com/", // TODO
    },
    {
      siteName: "HackerRank",
      iconifyClassname: "simple-icons:hackerrank",
      style: { color: "#2EC866" },
      profileLink: "https://www.hackerrank.com/", // TODO
    },
  ],
};

const degrees = {
  degrees: [
    {
      title: "Northeastern University",
      subtitle: "M.S. in Information Systems",
      logo_path: "",
      alt_name: "Northeastern University",
      duration: "2025 - 2027",
      descriptions: [
        "⚡ Focusing on data management, web development, and AI/ML applications.",
        "⚡ Coursework spans software engineering, databases, and applied machine learning.",
        "⚡ Expected graduation: May 2027.",
      ],
      website_link: "https://www.northeastern.edu/",
    },
    {
      title: "Mahindra École Centrale",
      subtitle: "B.Tech. in Computer Science & Engineering",
      logo_path: "",
      alt_name: "Mahindra École Centrale",
      duration: "2021 - 2025",
      descriptions: [
        "⚡ Built a strong foundation in algorithms, data structures, and databases.",
        "⚡ Studied web development and machine learning alongside core CS subjects.",
        "⚡ Worked on multiple full-stack and AI/ML academic projects.",
      ],
      website_link: "https://www.mahindrauniversity.edu.in/",
    },
  ],
};

// TODO: add certifications when available.
const certifications = {
  certifications: [],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Internships & Work",
  description:
    "I have worked as a Front-End Development Intern at fast-moving startups, building responsive, production web interfaces with React and modern JavaScript.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Internships",
      work: true,
      experiences: [
        {
          title: "Front-End Development Intern",
          company: "BrandLadder Technologies",
          company_url: "https://www.linkedin.com/",
          logo_path: "codeInLogo.png",
          duration: "2023 - 2025",
          location: "Hyderabad, India",
          description:
            "Built multiple web pages (Plans, Innovation, Services, Articles) using HTML, CSS, JavaScript, and React.js. Implemented dynamic, responsive UI components that enhanced website functionality and user experience.",
          color: "#0879bf",
        },
        {
          title: "Front-End Development Intern",
          company: "Bolt IoT",
          company_url: "https://www.linkedin.com/",
          logo_path: "codeInLogo.png",
          duration: "2022 - 2023",
          location: "Hyderabad, India",
          description:
            "Developed the front-end of the Bolt IoT website from scratch using HTML and JavaScript. Created responsive layouts and interactive features ensuring a seamless user experience across devices.",
          color: "#9b1578",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "A selection of projects I've built — from AI-powered applications to full-stack platforms and data systems.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description: "Some of my published articles, blogs and research.",
  avatar_image_path: "projects_image.svg",
};

// TODO: add publications when available. Empty hides the section.
const publications = {
  data: [],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "rithwik.jpg",
    description:
      "I'm reachable across most platforms and reply within 24 hours. Happy to talk about full-stack development, AI/ML, internships, and new opportunities.",
  },
  blogSection: {
    title: "Blogs",
    subtitle:
      "I occasionally write about what I'm building and learning in AI/ML and web development.",
    link: "https://www.linkedin.com/in/rithwikvarma/", // TODO: real blog link or remove
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Address",
    subtitle: "Boston, MA, USA",
    locality: "Boston",
    country: "USA",
    region: "Massachusetts",
    postalCode: "",
    streetAddress: "",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://maps.google.com/?q=Boston,MA",
  },
  phoneSection: {
    title: "Phone Number",
    subtitle: "(857) 351-1804",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};
