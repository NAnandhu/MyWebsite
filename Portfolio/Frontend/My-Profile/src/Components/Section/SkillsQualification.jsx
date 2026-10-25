import Badge from "../Badge/Badge";
import ReactIcon from "../../assets/Image/ReactJsIcon.png";
import Certi1 from "../../assets/Image/Certificate1 (1).png";
import Certi2 from "../../assets/Image/Certificate1 (2).png";
import Qualification from "../Cards/Qualification";
import PageMotion from "../Animation/PageMotion";
import Modals from "../Modal/Modal";
import { useState } from "react";

const SkillsQualification = () => {
  const [isOpen, setOpen] = useState(false);
  const [selectType, setSelectType] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const technicalSkills = [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "HTML5",
    "CSS",
    "JavaScript",
    "Blockchain",
  ];

  const softSkills = [
    "Quick Learner",
    "Self Motivated",
    "Team Collaboration",
    "Problem Solving",
    "Communication",
    "Hard Worker",
  ];

  return (
    <section id="skills" className="mx-auto mt-28 w-full max-w-[1300px] px-4 sm:px-6">
      <PageMotion>
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 px-6 py-12 sm:px-10 lg:px-12">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              Skills & Learning
            </p>
            <h3 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Skills & Qualification<span className="text-blue-400">.</span>
            </h3>
            <p className="mt-3 text-sm text-slate-400">
              A quick view of my core technologies, soft skills, and learning background.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="recruiter-card rounded-2xl p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-blue-300">Focus</p>
              <p className="mt-3 text-xl font-semibold text-white">Full Stack</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Frontend + backend + database thinking for complete product delivery.</p>
            </div>
            <div className="recruiter-card rounded-2xl p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-300">Delivery</p>
              <p className="mt-3 text-xl font-semibold text-white">10 Projects</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Hands-on experience building practical web applications with measurable outcomes.</p>
            </div>
            <div className="recruiter-card rounded-2xl p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Mindset</p>
              <p className="mt-3 text-xl font-semibold text-white">Fast Learner</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Comfortable adapting to new stacks, tools, and product requirements quickly.</p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
              <h4 className="text-lg font-semibold text-white">Technical Skills</h4>
              <div className="mt-5 flex flex-wrap gap-3">
                {technicalSkills.map((skill) => (
                  <Badge
                    key={skill}
                    Value={skill}
                    Icon={skill === "React.js" ? ReactIcon : undefined}
                    className="border-slate-700 bg-slate-950/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/60 hover:bg-slate-900"
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
              <h4 className="text-lg font-semibold text-white">Soft Skills</h4>
              <div className="mt-5 flex flex-wrap gap-3">
                {softSkills.map((skill) => (
                  <Badge
                    key={skill}
                    Value={skill}
                    className="border-slate-700 bg-slate-950/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/60 hover:bg-slate-900"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-800 pt-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
                  Academic Background
                </p>
                <h4 className="mt-2 text-2xl font-bold text-white">
                  Qualification<span className="text-blue-400">.</span>
                </h4>
              </div>
              <p className="max-w-md text-sm text-slate-400">
                Education, diploma program, and certification highlights.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <Qualification
                type="Qualification"
                onClick={(item) => {
                  setSelectType(item.type);
                  setSelectedItem(item);
                  setOpen(true);
                }}
                Heading="PG Diploma in Blockchain & Full Stack Development"
                Subheading="Digital University Kerala (IIITM-K)"
                Details="Focused on blockchain fundamentals, MERN stack, and full-stack web development."
                Score="7.71"
                Link={Certi1}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 px-5 py-5 transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-900/60"
              />

              <Qualification
                type="Qualification"
                onClick={(item) => {
                  setSelectType(item.type);
                  setSelectedItem(item);
                  setOpen(true);
                }}
                Heading="Bachelor of Computer Applications"
                Subheading="Baselios Poulose II Catholicos College, Piravom"
                Details="Built a strong foundation in programming, computer science, and application development."
                Score="4.88"
                Link={Certi2}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 px-5 py-5 transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-900/60"
              />
            </div>

            <div className="mt-10">
              <h3 className="text-lg font-semibold text-white">
                Certification
              </h3>

              <div className="mt-6 space-y-6">
                <Qualification
                  type="Certification"
                  onClick={(item) => {
                    setSelectType(item.type);
                    setSelectedItem(item);
                    setOpen(true);
                  }}
                  Heading="Developer Essentials for Blockchain"
                  Subheading="Kerala Blockchain Academy"
                  Details="Completed a foundational blockchain program covering blockchain basics, Ethereum, smart contracts, and dApp development."
                  Link={Certi1}
                  Showscore={false}
                  className="rounded-2xl border border-slate-800 bg-slate-900/40 px-5 py-5 transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-900/60"
                />

                <Qualification
                  type="Certification"
                  onClick={(item) => {
                    setSelectType(item.type);
                    setSelectedItem(item);
                    setOpen(true);
                  }}
                  Heading="Blockchain Foundation Program"
                  Subheading="Kerala Blockchain Academy"
                  Details="Completed training in blockchain fundamentals, distributed ledger concepts, Ethereum, and decentralized applications."
                  Link={Certi2}
                  Showscore={false}
                  className="rounded-2xl border border-slate-800 bg-slate-900/40 px-5 py-5 transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-900/60"
                />

                <Qualification
                  type="Certification"
                  onClick={(item) => {
                    setSelectType(item.type);
                    setSelectedItem(item);
                    setOpen(true);
                  }}
                  Heading="Python Full Stack Development"
                  Subheading="SDC Kaloor"
                  Details="Completed a full stack development course with Python, frontend development, backend programming, and database basics."
                  Link={Certi1}
                  Showscore={false}
                  className="rounded-2xl border border-slate-800 bg-slate-900/40 px-5 py-5 transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-900/60"
                />
              </div>
            </div>
          </div>
        </div>
      </PageMotion>

      <Modals
        isOpen={isOpen}
        onClose={() => setOpen(false)}
        title={
          selectType === "Qualification"
            ? "Qualification Details"
            : selectType === "Certification"
            ? "Certification Details"
            : "Skill Details"
        }
        data={selectedItem}
      />
    </section>
  );
};

export default SkillsQualification;
