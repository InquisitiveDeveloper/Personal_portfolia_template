export interface Project {
  id: number;
  name: string;
  description: string;
  image: string;
  tags: string[];
  category: string;
  link: string;
  github: string;
}

export interface Skill {
  name: string;
  level: number;
  icon: string;
  category: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export const projects: Project[] = [
  { id: 1, name: "E-Commerce Platform", description: "Full-stack marketplace with real-time inventory, payments, and admin dashboard.", image: "\u{1F6D2}", tags: ["Next.js", "Stripe", "PostgreSQL"], category: "Full-Stack", link: "#", github: "#" },
  { id: 2, name: "AI Dashboard", description: "Analytics platform with ML-powered insights and interactive visualizations.", image: "\u{1F4CA}", tags: ["React", "Python", "TensorFlow"], category: "Data", link: "#", github: "#" },
  { id: 3, name: "Social Media App", description: "Real-time social platform with chat, stories, and content feeds.", image: "\u{1F4AC}", tags: ["React Native", "Firebase", "Node.js"], category: "Mobile", link: "#", github: "#" },
  { id: 4, name: "Fitness Tracker", description: "Health and workout tracking app with personalized recommendations.", image: "\u{1F4AA}", tags: ["Swift", "HealthKit", "Core ML"], category: "Mobile", link: "#", github: "#" },
  { id: 5, name: "Blog CMS", description: "Headless CMS with MDX support, SEO optimization, and analytics.", image: "\u270D\uFE0F", tags: ["Next.js", "MDX", "Tailwind"], category: "Full-Stack", link: "#", github: "#" },
  { id: 6, name: "Weather App", description: "Beautiful weather app with location-based forecasts and radar maps.", image: "\u{1F324}\uFE0F", tags: ["React", "MapBox", "OpenWeather"], category: "Frontend", link: "#", github: "#" },
];

export const skills: Skill[] = [
  { name: "React / Next.js", level: 95, icon: "\u269B\uFE0F", category: "Frontend" },
  { name: "TypeScript", level: 90, icon: "\u{1F537}", category: "Language" },
  { name: "Node.js", level: 88, icon: "\u{1F7E2}", category: "Backend" },
  { name: "Python", level: 82, icon: "\u{1F40D}", category: "Language" },
  { name: "UI/UX Design", level: 85, icon: "\u{1F3A8}", category: "Design" },
  { name: "PostgreSQL", level: 87, icon: "\u{1F5C4}\uFE0F", category: "Database" },
];

export const experiences: Experience[] = [
  { company: "TechCorp", role: "Senior Full-Stack Developer", period: "2022 - Present", description: "Leading a team of 8 engineers building enterprise SaaS products. Architected microservices infrastructure serving 2M+ users.", tags: ["React", "Go", "AWS", "K8s"] },
  { company: "StartupXYZ", role: "Full-Stack Developer", period: "2020 - 2022", description: "Built core product features from scratch. Grew platform from 0 to 50K monthly active users.", tags: ["Next.js", "Node.js", "MongoDB"] },
  { company: "WebAgency", role: "Junior Developer", period: "2018 - 2020", description: "Developed responsive websites and web applications for 30+ clients across various industries.", tags: ["React", "PHP", "WordPress"] },
];

export const testimonials: Testimonial[] = [
  { quote: "Alex delivered our platform ahead of schedule with exceptional quality. A true professional who goes above and beyond.", name: "Sarah Mitchell", role: "CEO, TechVentures", avatar: "SM" },
  { quote: "Working with Alex was a game-changer. The attention to detail and technical expertise is remarkable.", name: "David Chen", role: "CTO, DataFlow", avatar: "DC" },
  { quote: "One of the most talented developers I've worked with. Highly recommend for any complex project.", name: "Lisa Park", role: "Product Lead, InnovateCo", avatar: "LP" },
];
