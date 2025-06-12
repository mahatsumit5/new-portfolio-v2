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
import { Timeline } from "@/components/ui/timeline";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";
import { getActiveSkills } from "@/database/actions/skills.action";
import { ISkills } from "@/database/models/skills.model";
import { Spotlight } from "@/components/ui/spotlight";
import { cn } from "@/lib/utils";

const images = [
  "https://assets.aceternity.com/cloudinary_bkp/3d-card.png",
  "https://assets.aceternity.com/animated-modal.png",
  "https://assets.aceternity.com/animated-testimonials.webp",
  "https://assets.aceternity.com/cloudinary_bkp/Tooltip_luwy44.png",
  "https://assets.aceternity.com/github-globe.png",
  "https://assets.aceternity.com/glare-card.png",
  "https://assets.aceternity.com/layout-grid.png",
  "https://assets.aceternity.com/flip-text.png",
  "https://assets.aceternity.com/hero-highlight.png",
  "https://assets.aceternity.com/carousel.webp",
  "https://assets.aceternity.com/placeholders-and-vanish-input.png",
  "https://assets.aceternity.com/shooting-stars-and-stars-background.png",
  "https://assets.aceternity.com/signup-form.png",
  "https://assets.aceternity.com/cloudinary_bkp/stars_sxle3d.png",
  "https://assets.aceternity.com/spotlight-new.webp",
  "https://assets.aceternity.com/cloudinary_bkp/Spotlight_ar5jpr.png",
  "https://assets.aceternity.com/cloudinary_bkp/Parallax_Scroll_pzlatw_anfkh7.png",
  "https://assets.aceternity.com/tabs.png",
  "https://assets.aceternity.com/cloudinary_bkp/Tracing_Beam_npujte.png",
  "https://assets.aceternity.com/cloudinary_bkp/typewriter-effect.png",
  "https://assets.aceternity.com/glowing-effect.webp",
  "https://assets.aceternity.com/hover-border-gradient.png",
  "https://assets.aceternity.com/cloudinary_bkp/Infinite_Moving_Cards_evhzur.png",
  "https://assets.aceternity.com/cloudinary_bkp/Lamp_hlq3ln.png",
  "https://assets.aceternity.com/macbook-scroll.png",
  "https://assets.aceternity.com/cloudinary_bkp/Meteors_fye3ys.png",
  "https://assets.aceternity.com/cloudinary_bkp/Moving_Border_yn78lv.png",
  "https://assets.aceternity.com/multi-step-loader.png",
  "https://assets.aceternity.com/vortex.png",
  "https://assets.aceternity.com/wobble-card.png",
  "https://assets.aceternity.com/world-map.webp",
];
export default async function Home() {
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
      {/* <MacbookScroll
        src="https://assets.aceternity.com/templates/startup-1.webp"
        title="About Me"
        showGradient
      /> */}

      <TracingBeam className="px-2">
        <div className="flex flex-wrap gap-2 justify-center w-full">
          {projects.map((item) => (
            <ThreeDCardDemo key={item.name} project={item} />
          ))}
        </div>
      </TracingBeam>

      <Timeline
        data={[
          {
            content: (
              <div>
                <p className="text-neutral-500 dark:text-neutral-300">
                  I started my journey in web development, focusing on creating
                  interactive and engaging user experiences.
                </p>
                <ThreeDCardDemo
                  project={{
                    chrome: "",
                    description: "",
                    githubUrl: "",
                    image: "",
                    name: "My first Project",
                    technologies: "",
                  }}
                />
              </div>
            ),
            title: "Rebb Tech Pvt Ltd",
          },
          {
            content: (
              <div className="flex flex-wrap gap-2 justify-center w-full">
                {projects.map((item) => (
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
