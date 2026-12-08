import { Hero } from "@/components/portfolio/hero";
import { Sections } from "@/components/portfolio/sections";
import { cms } from "@/lib/cms";

export default async function Page() {
  const profile = await cms.getEntry("profile", "sonu");
  if (!profile) return <main>Portfolio content is unavailable.</main>;
  const data = profile.data;
  return (
    <>
      <div className="area">
        <div className="circles">
          <Hero
            name={data.name}
            intro={data.intro}
            location={data.location}
            github={data.github}
            linkedin={data.linkedin}
          />
          <Sections
            about={data.about}
            projects={data.projects}
            experience={data.experience}
            skills={data.skills}
            email={data.email}
            github={data.github}
            linkedin={data.linkedin}
          />
        </div>
      </div>
    </>
  );
}
