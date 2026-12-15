import Reveal from "./Reveal";
import { AiOutlineGithub, AiOutlineLinkedin, AiOutlineMail } from "react-icons/ai";

const Contact = () => (
  <section className="px-6 max-w-[1000px] mx-auto py-16 scroll-mt-24" id="contact">
    <Reveal>
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-purple-900/30 to-white/[0.03] p-8 md:p-12 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="uppercase tracking-[0.25em] text-xs text-purple-300 mb-3">Get in touch</p>
          <h2 className="text-3xl md:text-4xl text-white font-bold mb-4">Let’s build something <span className="text-purple-400">meaningful.</span></h2>
          <p className="!text-gray-300 text-base mb-7">Open to conversations about software engineering, full-stack development and digital product opportunities.</p>
          <a href="mailto:kaushalsingh8178@gmail.com" className="inline-flex items-center gap-2 text-purple-300 hover:text-white transition"><AiOutlineMail /> kaushalsingh8178@gmail.com</a>
          <div className="flex gap-5 text-2xl text-gray-300 mt-6">
            <a aria-label="GitHub" href="https://github.com/kaushalsingh0602" target="_blank" rel="noreferrer"><AiOutlineGithub /></a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/kaushal-singh-2a2b8722a/" target="_blank" rel="noreferrer"><AiOutlineLinkedin /></a>
          </div>
        </div>
        <form action="https://getform.io/f/bxojrpra" method="POST" className="space-y-4">
          <label className="block text-sm text-gray-300">Your name<input required type="text" name="name" placeholder="Name" className="mt-2 w-full rounded-lg bg-gray-950/70 border border-white/15 py-3 px-4 text-white outline-none focus:border-purple-400" /></label>
          <label className="block text-sm text-gray-300">Email address<input required type="email" name="email" placeholder="you@example.com" className="mt-2 w-full rounded-lg bg-gray-950/70 border border-white/15 py-3 px-4 text-white outline-none focus:border-purple-400" /></label>
          <label className="block text-sm text-gray-300">Message<textarea required name="message" rows="4" placeholder="Tell me a little about your project..." className="mt-2 w-full rounded-lg bg-gray-950/70 border border-white/15 py-3 px-4 text-white outline-none focus:border-purple-400" /></label>
          <button type="submit" className="w-full py-3 rounded-lg text-white font-semibold bg-purple-600 hover:bg-purple-500 transition">Send message</button>
        </form>
      </div>
    </Reveal>
  </section>
);

export default Contact;
