export const siteConfig = {
  name: "Teresia Kubai",
  initials: "TK",
  role: "Procurement & Supply Chain Management Professional",
  email: "terrykubai2013@gmail.com",
  location: "Nyandarua County, Kenya",
  cvUrl:
    "https://drive.google.com/uc?export=download&id=1Tsl4vegBDq_JGqJh-hza4jnsujtTtgt_",
  portraitPath: "/images/teresia-kubai.jpg",
  aboutImagePath: "/images/teresia-kubai-about.jpg",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const sectionIds = navItems.map((item) => item.id);
