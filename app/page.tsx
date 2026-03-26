import Link from "next/link";
import { Github, Linkedin, Twitter, Mail, MapPin, ExternalLink, ArrowUp, ArrowRight, Download, Send } from "lucide-react";
import { projects, skills, experiences, testimonials } from "@/lib/data";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-gray-950/80 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-sm font-bold text-gray-950">AR</div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#about" className="text-sm text-gray-400 hover:text-white transition">About</a>
              <a href="#skills" className="text-sm text-gray-400 hover:text-white transition">Skills</a>
              <a href="#projects" className="text-sm text-gray-400 hover:text-white transition">Projects</a>
              <a href="#experience" className="text-sm text-gray-400 hover:text-white transition">Experience</a>
              <a href="#contact" className="text-sm text-gray-400 hover:text-white transition">Contact</a>
            </div>
            <a href="#contact" className="px-4 py-2 bg-emerald-500 text-gray-950 text-sm font-semibold rounded-full hover:bg-emerald-400 transition">
              Hire Me
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <p className="text-emerald-400 font-medium mb-4">Hi, I&apos;m</p>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Alex Rivera</span>
          </h1>
          <h2 className="mt-4 text-2xl md:text-3xl text-gray-400 font-light">Full-Stack Developer & Designer</h2>
          <p className="mt-6 text-gray-500 max-w-xl text-lg leading-relaxed">
            I craft beautiful, performant web experiences with modern technologies. Passionate about clean code, elegant design, and building products that make a difference.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="inline-flex items-center gap-2 px-7 py-3 bg-emerald-500 text-gray-950 rounded-full font-semibold hover:bg-emerald-400 transition">
              View Projects <ArrowRight className="w-4 h-4" />
            </a>
            <button className="inline-flex items-center gap-2 px-7 py-3 border border-white/10 text-white rounded-full font-semibold hover:bg-white/5 transition">
              <Download className="w-4 h-4" /> Download CV
            </button>
          </div>
          <div className="mt-10 flex items-center gap-4">
            {[
              { icon: Github, href: "#" },
              { icon: Linkedin, href: "#" },
              { icon: Twitter, href: "#" },
              { icon: Mail, href: "#" },
            ].map((social, i) => (
              <a key={i} href={social.href} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-emerald-400 hover:border-emerald-400/30 hover:bg-emerald-400/5 transition">
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-6xl font-bold text-gray-950 mx-auto">
              AR
            </div>
            <div>
              <h3 className="text-sm font-medium text-emerald-400 uppercase tracking-wider mb-2">About Me</h3>
              <h2 className="text-3xl font-bold mb-6">Crafting digital experiences for over 5 years</h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                I&apos;m a full-stack developer based in San Francisco with a passion for building beautiful, functional web applications. I specialize in React, Node.js, and modern web technologies.
              </p>
              <p className="text-gray-400 leading-relaxed">
                When I&apos;m not coding, you&apos;ll find me contributing to open-source projects, writing technical blog posts, or exploring the latest in AI and machine learning.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {[
              { number: "5+", label: "Years Experience" },
              { number: "50+", label: "Projects Completed" },
              { number: "30+", label: "Happy Clients" },
              { number: "15+", label: "Awards Won" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 border border-white/10 backdrop-blur rounded-2xl p-6 text-center">
                <p className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">{stat.number}</p>
                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-medium text-emerald-400 uppercase tracking-wider mb-2">Skills</h3>
          <h2 className="text-3xl font-bold mb-12">Technologies I work with</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <div key={skill.name} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all group">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="font-semibold">{skill.name}</span>
                  <span className="ml-auto text-sm text-emerald-400 font-medium">{skill.level}%</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-500" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-sm font-medium text-emerald-400 uppercase tracking-wider mb-2">Projects</h3>
              <h2 className="text-3xl font-bold">Featured work</h2>
            </div>
            <Link href="/projects" className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300">
                <div className="aspect-video bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center text-5xl group-hover:scale-105 transition-transform duration-300">
                  {project.image}
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-lg mb-2 group-hover:text-emerald-400 transition">{project.name}</h4>
                  <p className="text-sm text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 rounded-full">{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <a href={project.link} className="flex items-center gap-1 text-gray-400 hover:text-emerald-400 transition">
                      <ExternalLink className="w-3.5 h-3.5" /> View
                    </a>
                    <a href={project.github} className="flex items-center gap-1 text-gray-400 hover:text-emerald-400 transition">
                      <Github className="w-3.5 h-3.5" /> Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-medium text-emerald-400 uppercase tracking-wider mb-2">Experience</h3>
          <h2 className="text-3xl font-bold mb-12">Where I&apos;ve worked</h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-emerald-500/20" />
            <div className="space-y-12">
              {experiences.map((exp) => (
                <div key={exp.period} className="relative pl-12">
                  <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-gray-950" />
                  <span className="text-sm text-emerald-400 font-medium">{exp.period}</span>
                  <h4 className="text-xl font-bold mt-1">{exp.role}</h4>
                  <p className="text-gray-500 font-medium">{exp.company}</p>
                  <p className="mt-3 text-gray-400 leading-relaxed">{exp.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 text-xs font-medium bg-white/5 border border-white/10 text-gray-400 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-medium text-emerald-400 uppercase tracking-wider mb-2">Testimonials</h3>
          <h2 className="text-3xl font-bold mb-12">What people say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <span className="text-5xl text-emerald-500/20 font-serif">&ldquo;</span>
                <p className="text-gray-300 leading-relaxed mt-2">{t.quote}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-gray-950">{t.avatar}</div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-medium text-emerald-400 uppercase tracking-wider mb-2">Contact</h3>
          <h2 className="text-4xl font-bold mb-12">Let&apos;s Work Together</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                <input type="text" placeholder="Your name" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <input type="email" placeholder="your@email.com" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea rows={5} placeholder="Tell me about your project..." className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition resize-none" />
              </div>
              <button className="inline-flex items-center gap-2 px-8 py-3 bg-emerald-500 text-gray-950 rounded-full font-semibold hover:bg-emerald-400 transition">
                <Send className="w-4 h-4" /> Send Message
              </button>
            </div>
            <div className="space-y-8 pt-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">alex@example.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium">San Francisco, CA</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <p className="font-medium">Available for freelance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <p className="text-sm text-gray-600">&copy; 2024 Alex Rivera. All rights reserved.</p>
          <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition">
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}
