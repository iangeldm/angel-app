/** Single source of truth for the project's identity, SEO and author data. */
export const SITE = {
  info: {
    name: "Angel De La Torre",
    description:
      "Portafolio web de Angel De La Torre, desarrollador web: proyectos, tecnologías y contacto."
  },

  author: {
    name: "Angel DM",
    url: "https://iangeldm.com",
    github: "https://github.com/iangeldm",
    twitterHandle: "@iangeldm"
  },

  repository: "https://github.com/iangeldm/angel-app",

  seo: {
    url: "https://angel-app.vercel.app",
    title: "AD | Angel De La Torre",
    titleTemplate: "AD | %s",
    description:
      "Portafolio web de Angel De La Torre, desarrollador web: proyectos, tecnologías y contacto.",
    lang: "es",
    locale: "es_CO",
    keywords: ["portafolio", "desarrollador web", "astro", "react"]
  },

  social: {
    linkedin: "https://www.linkedin.com/in/iangeldm",
    github: "https://github.com/iangeldm",
    twitter: "https://twitter.com/iangeldm",
    instagram: "https://www.instagram.com/iangeldm",
    discord: "https://discord.gg/DQjKeJnSQG"
  }
} as const
