import SectionTitle from "../components/SectionTitle"
import { useRef } from "react"
import emailjs from "@emailjs/browser"

const Contact = () => {
  const form = useRef()

  const sendEmail = (e) => {
    e.preventDefault()

    emailjs
      .sendForm(
        "portfolio_service",
        "template_d6gap2f",
        form.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          alert("Message Sent Successfully!")
        },
        (error) => {
          alert("Failed to send message")
          console.log(error)
        }
      )

    e.target.reset()
  }

  return (
    <section id="contact" className="py-24 px-6 bg-zinc-900">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Let's Connect" />

        <form
          ref={form}
          onSubmit={sendEmail}
          className="space-y-6 bg-zinc-950 border border-zinc-800 p-8 rounded-3xl"
        >
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            required
            className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-xl outline-none focus:border-cyan-400"
          />

          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            required
            className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-xl outline-none focus:border-cyan-400"
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Your Message"
            required
            className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-xl outline-none focus:border-cyan-400"
          ></textarea>

          <button
            type="submit"
            className="bg-cyan-400 text-black px-8 py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact