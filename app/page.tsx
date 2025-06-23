import { ThreeDCardDemo } from "@/components/Card";
import TopNavigation from "@/components/ui/TopNavigation";
import { TracingBeam } from "@/components/ui/tracing-beam";
import Header from "@/components/Header";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { ProjectParallax } from "@/components/ui/project-parallax";
import { getActiveProjects } from "@/database/actions/projects.actions";
import { IProject } from "@/database/models/project.model";
import { Timeline } from "@/components/ui/timeline";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";
import { getActiveSkills } from "@/database/actions/skills.action";
import { ISkills } from "@/database/models/skills.model";
import { auth0 } from "@/lib/auth0";

export default async function Home() {
  const session = await auth0.getSession();
  auth0.startInteractiveLogin({});
  console.log(session);
  const data: IProject[] = await getActiveProjects();
  const skills: ISkills[] = await getActiveSkills();

  return (
    <div className=" h-full bg-background flex flex-col  items-center justify-center gap-5 ">
      <Header />
      <div className="hidden md:block sticky top-8 z-50">
        <TopNavigation />
      </div>
      <div className="w-full overflow-hidden">
        <ProjectParallax products={data} />
      </div>

      <ThreeDMarquee images={skills.map((item) => item.image)} />

      <TracingBeam className="px-2">
        <div className="flex flex-wrap gap-2 justify-center w-full">
          {data.map((item) => (
            <ThreeDCardDemo key={item.name} project={item} />
          ))}
        </div>
      </TracingBeam>

      <Timeline
        data={[
          {
            content: (
              <div className="flex flex-wrap gap-2 justify-center w-full">
                {data.map((item) => (
                  <ThreeDCardDemo key={item.name} project={item} />
                ))}
              </div>
            ),
            title: "Dented Code Academy",
          },
          { content: <p>Hello</p>, title: "Southern Cross University" },
        ]}
      />
      <ContactSection />

      <Footer />
    </div>
  );
}
