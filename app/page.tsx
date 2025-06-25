import { ThreeDCardDemo } from "@/components/Card";
import TopNavigation from "@/components/ui/TopNavigation";
import { TracingBeam } from "@/components/ui/tracing-beam";
import Header from "@/components/Header";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { getActiveProjects } from "@/database/actions/projects.actions";
import { IProject } from "@/database/models/project.model";
import { Timeline } from "@/components/ui/timeline";
import { getActiveSkills } from "@/database/actions/skills.action";
import { ISkills } from "@/database/models/skills.model";
import { auth0 } from "@/lib/auth0";
import { SkillParrallax } from "@/components/ui/skill-parrallax";
import { createExtra, getExtra } from "@/database/actions/extra.action";
import { IExtra } from "@/database/models/extra.model";

export default async function Home() {
  const session = await auth0.getSession();
  auth0.startInteractiveLogin({});
  console.log(session);
  const data: IProject[] = await getActiveProjects();
  const skills: ISkills[] = await getActiveSkills();
  const extra: IExtra = await getExtra();
  // await createExtra({
  //   aboutMe:
  //     "I am a Frontend Engineer with 3+ years of experience, passionate about building engaging user interfaces with React, TypeScript, and Next.js. My strong full-stack foundations with Node.js enable me to develop comprehensive, user-focused solutions. I thrive in collaborative environments, working with cross-functional teams to deliver efficient and scalable web applications.",
  //   email: "mahatsumit5@gmail.com",
  //   name: "Sumit Mahat",
  //   title: "Full Stack Developer",
  // });
  return (
    <div className=" h-full bg-background flex flex-col  items-center justify-center gap-5 ">
      <Header />
      <div className="hidden md:block sticky top-8 z-50">
        <TopNavigation />
      </div>
      <div className="w-full overflow-hidden">
        <SkillParrallax skills={skills} extra={extra} />
      </div>
      <Timeline
        data={[
          {
            title: "June 2024",
            content: (
              <p className="text-3xl">
                Completed Professional Year Program @ QIBA
              </p>
            ),
          },
          {
            title: "June 2023",
            content: (
              <div className="flex flex-col gap-2">
                <p className="text-3xl font-semibold">
                  Frontend Engineer at Rebb Tech Pvt Ltd
                </p>
                <ul className="list-disc pl-5">
                  <li>Worked on various projects</li>
                  <li>Learned new technologies</li>
                  <li>Contributed to open source</li>
                  <li>Participated in hackathons</li>
                  <li>Collaborated with other developers</li>
                  <li>Improved my skills</li>
                  <li>Gained experience in software development</li>
                </ul>
              </div>
            ),
          },
          {
            title: "June 2022",
            content: (
              <div className="flex flex-col gap-2">
                <p className="text-3xl font-semibold">
                  Junior Developer @ Rebb Tech Pvt Ltd
                </p>
                <ul className="list-disc pl-5">
                  <li>Worked on various projects</li>
                  <li>Learned new technologies</li>
                  <li>Contributed to open source</li>
                  <li>Participated in hackathons</li>
                  <li>Collaborated with other developers</li>
                  <li>Improved my skills</li>
                  <li>Gained experience in software development</li>
                </ul>
              </div>
            ),
          },
          {
            title: "October 2022",
            content: <p>Completed Bachelor @ SCU</p>,
          },

          {
            content: <>Late 2018</>,
            title: "Started working at Macdonalds",
          },
        ]}
      />
      <p className="text-3xl font-semiboldp">Personal Projects</p>{" "}
      <TracingBeam className="px-2">
        <div className="flex flex-wrap gap-2 justify-center w-full">
          {data.map((item) => (
            <ThreeDCardDemo key={item.name} project={item} />
          ))}
        </div>
      </TracingBeam>
      <ContactSection />
      <Footer />
    </div>
  );
}
