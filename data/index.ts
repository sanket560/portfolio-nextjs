import vu from "../Images/vu.png";
import jsp from "../Images/jsp.jpeg";
import echobazar from "../Images/echobazar.png";
import vishwaevents from "../Images/vishwaevents.png";
import film from "../Images/film.png";
import react from '../Images/svg/re.svg';
import express from '../Images/svg/express.svg';
import node from '../Images/svg/nodejs.svg';
import mongodb from '../Images/svg/mongodb.svg';
import nextjs from '../Images/svg/next.svg';
import tailwind from '../Images/svg/tail.svg';
import stripe from '../Images/svg/stripe.svg';
import redux from '../Images/svg/redux.svg';
import syngenta from '../Images/svg/syngenta.svg'
import conqt from "../Images/Conqt.png";

type NavItem = {
  name: string;
  link: string;
  icon: string;
};

export const navItems: NavItem[] = [
  { name: "Home", link: "#home", icon: "home" },
  { name: "Education", link: "#education", icon: "education" },
  { name: "Projects", link: "#projects", icon: "projects"},
  { name: "Experience", link: "#experience", icon: "experience" },
  { name: "Skills", link: "#skills", icon: "skills" },
  { name: "Contact", link: "#contact", icon: "contact" },
]

export const education = [
  {
    course: "Bachelor Of Technology In Computer Engineering",
    collegeName: "Vishwakarma University, Pune",
    completion: "2022 - 2025 | Completed",
    img: vu,
    marks: "CGPA : 8.7 / 10",
  },
  {
    course: "Diploma In Computer Engineering",
    collegeName: "Jaywantrao Sawant Polytechnic, Pune",
    completion: "2019 - 2022 | Completed",
    img: jsp,
    marks: "CGPA : 8.2 / 10",
  }
];

export const projects = [
    {
      id: 1,
      title: "Echobazar - Ecommerce",
      des: "Developed a comprehensive ECommerce platform enabling users to seamlessly browse products, manage their shopping cart, and process orders. Implemented a dynamic product browsing and checkout, with integrated Stripe payment processing.",
      img: echobazar,
      iconLists: [react , nextjs, mongodb, tailwind, stripe],
      link: "https://echobazar.netlify.app/",
    },
    {
      id: 2,
      title: "VishwaEvents",
      des: "Event Management System enabling students to create, manage, and register for events within the college community. Implemented an event creation and registration, with integrated ticket generation upon registration to provide attendees with personalized access to events.",
      img: vishwaevents,
      iconLists: [mongodb ,express, react, node, tailwind],
      link: "https://vishwa-events.vercel.app/",
    },
    {
      id: 3,
      title: "FilmJunction",
      des: "A dynamic web application built using React and Redux Toolkit, designed to provide users with a seamless experience for discovering and exploring movies and TV shows. Leveraging the Movies Database API, FilmJunction offers an extensive collection of titles, ensuring users can easily find their favorite entertainment content.",
      img: film,
      iconLists: [react, redux, tailwind],
      link: "https://film-junction.vercel.app/",
    },
]

export const workExperience = [
  {
    id: 1,
    title: "Software Engineer",
    company: "Syngenta",
    desc: `Cropwise Planting (Jan 2025 - Jul 2025)\n\nFixed 100+ UI defects and delivered hotfixes in collaboration with design teams\n- Converted TIFF-based NDVI data into interactive Canvas visualizations\n- Improved zone & field management UX with enhanced tooltips\n- Added Playwright E2E tests for new UI components\n\nInsights Engine (Aug 2025 - Present)\n\nIE Hub\n- Built UI for testing and validating ML models\n- Integrated backend APIs for model execution and result visualization\n- Upgraded Ant Design v4 → v5 and resolved all breaking changes\n- Supported backend team during AWS ECR migration\n\nCropwise Open Platform (COP)\n- Built a fully responsive public website from scratch\n- Implemented AWS SES + S3 for contact data processing\n- Added Amplitude analytics and Cookiebot for tracking & compliance\n- Secured forms using Google reCAPTCHA v3\n- Integrated SonarCloud and Jest for quality and testing`,
    className: "md:col-span-2",
    img: syngenta,
    date: "Jan 2025 - Present",
  },
  {
    id: 2,
    title: "Frontend Developer - Intern",
    company: "Fyoocher",
    desc: "Developed responsive user interfaces across 3 B2C projects using React.js and REST APIs, improving mobile load speed by 28%. Integrated backend APIs and improved data handling workflows, reducing UI latency by 30%. Spearheaded accessibility enhancements, aligning product interfaces with WCAG standards to support inclusive design.",
    className: "md:col-span-2",
    img: conqt,
    date: "Jun 2024 - Dec 2024",
  },
];

export const skillsData = [
  'HTML',
  'CSS',
  'javascript',
  'Typescript',
  'React',
  'nextjs',
  'Tailwind',
  'MongoDB',
  'MySQL',
  'Git',
  'Github',
  'Bootstrap',
  'Figma',
  'Firebase',
  'MaterialUI',
  'Stripe',
  'Nodejs',
  'Markdown',
  'redux',
  'Java',
  'Python'
]
