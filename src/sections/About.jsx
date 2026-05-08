import SectionTitle from "../components/SectionTitle";

const About = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionTitle title="About Me" />

        <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
          <ul className="space-y-4 text-zinc-300 text-lg leading-relaxed list-disc pl-6">
            <li>
              Full Stack Developer passionate about building modern and scalable
              web applications.
            </li>

            <li>
              Skilled in React.js, Tailwind CSS, JavaScript, Node.js,
              Express.js, MongoDB, and Java.
            </li>

            <li>
              Strong understanding of frontend development, responsive UI
              design, and REST APIs.
            </li>

            <li>
              Currently building real-world projects including college
              management systems and community platforms.
            </li>

            <li>
              Interested in MERN Stack, Java backend development, system design,
              and software architecture.
            </li>

            <li>
              Fast learner with strong problem-solving skills and adaptability
              to new technologies.
            </li>

            <li>Focused on writing clean, efficient, and maintainable code.</li>

            <li>
              Actively looking for opportunities to learn, contribute, and grow
              as a Software Developer.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
