import { ThreeDCardDemo } from "@/components/Card";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import TopNavigation from "@/components/ui/TopNavigation";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { projects } from "@/constants/project";
import Header from "@/components/Header";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { ProjectParallax } from "@/components/ui/project-parallax";
import { getActiveProjects } from "@/database/actions/projects.actions";
import { IProject } from "@/database/models/project.model";

export default async function Home() {
  const data: IProject[] = await getActiveProjects();
  return (
    <div className=" h-full bg-background flex flex-col  items-center justify-center gap-5 ">
      <Header />
      <div className="hidden md:block sticky top-0 z-50">
        <TopNavigation />
      </div>
      <div className="w-full overflow-hidden">
        <ProjectParallax products={data} />
      </div>

      <MacbookScroll
        src="https://assets.aceternity.com/templates/startup-1.webp"
        title="About Me"
        showGradient
      />

      <TracingBeam className="px-2">
        <div className="flex flex-wrap gap-2 justify-center w-full">
          {projects.map((item) => (
            <ThreeDCardDemo key={item.name} project={item} />
          ))}
        </div>
      </TracingBeam>
      {/* <Timeline data={data as Time} /> */}
      <ContactSection />

      <Footer />
    </div>
  );
}
