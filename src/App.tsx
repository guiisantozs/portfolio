import { useEffect } from "react";
import Header from "./components/Header";
import { Contact, Footer } from "./components/Editorial";
import { About, FeaturedProjects, Hero, Marquee } from "./components/HomeIntro";
import { pageMetadata, pageTitle } from "./data/site";
import { Building, Capabilities, ContentPreview, GitHubActivity, Stack } from "./pages/HomeSections";
import { AboutPage, CaseStudyPage, ChangelogPage, ContentsPage, NotFoundPage, PrivacyPage, ProjectsPage } from "./pages/Pages";
import { currentPath } from "./routes";

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <FeaturedProjects />
      <Capabilities />
      <Stack />
      <Building />
      <ContentPreview />
      <GitHubActivity />
      <Contact />
    </>
  );
}

function Page({ path }: { path: string }) {
  if (path === "") return <Home />;
  if (path === "sobre") return <AboutPage />;
  if (path === "privacidade") return <PrivacyPage />;
  if (path === "projetos") return <ProjectsPage />;
  if (path.startsWith("projetos/")) return <CaseStudyPage projectId={path.slice("projetos/".length)} />;
  if (path === "conteudos") return <ContentsPage />;
  if (path === "changelog") return <ChangelogPage />;
  return <NotFoundPage />;
}

export default function App() {
  const path = currentPath();
  useEffect(() => {
    const metadata = pageMetadata[path] ?? pageMetadata["404"];
    document.title = pageTitle(path);
    document.querySelector('meta[name="description"]')?.setAttribute("content", metadata.description);
    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: "instant" });
  }, [path]);

  return (
    <>
      <a className="skip-link" href="#main">Pular para o conteúdo</a>
      <div className="site-shell">
        <Header path={path} />
        <main id="main" tabIndex={-1}><Page path={path} /></main>
        <Footer />
      </div>
    </>
  );
}
