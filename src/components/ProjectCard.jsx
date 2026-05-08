const ProjectCard = ({ project }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:-translate-y-2 transition duration-300 shadow-lg hover:shadow-cyan-500/10">
      <div className="h-52 bg-linear-to-br from-cyan-400/20 to-purple-500/20"></div>

      <div className="p-6">
        <h3 className="text-2xl font-bold mb-4">
          {project.title}
        </h3>

        <p className="text-zinc-400 mb-5 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          {project.tech.map((tech, index) => (
            <span
              key={index}
              className="bg-zinc-800 px-3 py-1 rounded-full text-sm text-cyan-400"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <a
            href={project.live}
            className="bg-cyan-400 text-black px-4 py-2 rounded-xl font-semibold"
          >
            Live Demo
          </a>

          <a
            href={project.github}
            className="border border-cyan-400 px-4 py-2 rounded-xl"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard