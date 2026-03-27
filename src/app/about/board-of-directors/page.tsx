import { PageIntro } from "@/components/page-intro";
import { boardOfDirectors } from "@/lib/data";
import { createAnchorId } from "@/lib/utils";

export default function BoardOfDirectorsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 pb-24">
      <PageIntro
        eyebrow="Leadership"
        title="Board of Directors"
        description="The Botswana Communications Regulatory Authority is led by a team of non-executive board directors who provide strategic direction in line with the National Digital Economy Roadmap."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Board of Directors" },
        ]}
      />
      <div className="container mx-auto px-4 pt-12 md:px-6">
        <div className="mx-auto max-w-4xl space-y-12">

          <div className="space-y-10">
            {boardOfDirectors.map((member) => (
              <div
                key={member.name}
                id={createAnchorId(member.name)}
                className="scroll-mt-28 flex flex-col items-start gap-6 rounded-[1.5rem] border border-neutral-100 bg-white p-6 shadow-sm md:flex-row md:p-8"
              >
                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-blue-100 bg-blue-50 md:h-28 md:w-28">
                  <span className="text-3xl font-semibold uppercase text-blue-200 md:text-4xl">
                    {member.name.slice(0, 1)}
                  </span>
                </div>
                <div className="flex-grow space-y-4">
                  <div>
                    <h2 className="text-xl font-semibold text-neutral-900">{member.name}</h2>
                    <p className="text-sm font-medium text-blue-600">{member.role}</p>
                  </div>
                  <div className="space-y-3 text-left text-sm leading-7 text-neutral-600">
                    {Array.isArray(member.bio) 
                      ? member.bio.map((p, i) => <p key={i}>{p}</p>)
                      : <p>{member.bio}</p>
                    }
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
