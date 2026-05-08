import { FaGithub, FaLinkedin } from "react-icons/fa"

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-zinc-900/80 backdrop-blur-md z-50 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-cyan-400">
          PortX
        </h1>

        <ul className="hidden md:flex gap-8 text-sm font-medium">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="flex gap-5 text-2xl">

  <a
    href="https://github.com/Samar060"
    target="_blank"
    rel="noreferrer"
    className="hover:text-cyan-400 hover:scale-110 transition duration-300"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/rahulkumar1809/"
    target="_blank"
    rel="noreferrer"
    className="hover:text-cyan-400 hover:scale-110 transition duration-300"
  >
    <FaLinkedin />
  </a>

</div>
      </div>
    </nav>
  )
}

export default Navbar