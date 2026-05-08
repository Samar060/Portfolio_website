import SectionTitle from "../components/SectionTitle"
import { skills } from "../data/skills"

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-zinc-900">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="Skills" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon

            return (
              <div
                key={index}
                className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 flex flex-col items-center hover:border-cyan-400 hover:-translate-y-2 transition duration-300"
              >
                <Icon className="text-6xl text-cyan-400 mb-5" />

                <h3 className="font-semibold text-lg">
                  {skill.name}
                </h3>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills