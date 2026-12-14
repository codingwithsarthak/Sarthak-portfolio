import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiSend,
  FiMapPin,
  FiCheckCircle,
} from "react-icons/fi";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const { name, email, subject, message } = formData;

    const mailtoLink =
      `mailto:sarthak9306@gmail.com` +
      `?subject=${encodeURIComponent(subject || `Portfolio Contact: ${name}`)}` +
      `&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      )}`;

    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  const contactDetails = [
    {
      icon: FiMail,
      label: "Email",
      value: "sarthak9306@gmail.com",
      href: "mailto:sarthak9306@gmail.com",
    },
    {
      icon: FiGithub,
      label: "GitHub",
      value: "codingwithsarthak",
      href: "https://github.com/codingwithsarthak",
    },
    {
      icon: FiLinkedin,
      label: "LinkedIn",
      value: "Connect with me",
      href: "https://www.linkedin.com/in/sarthak-7aa082339/",
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080d1c] px-6 py-24 lg:px-10"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Let's connect
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Get In <span className="text-blue-400">Touch</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Have an internship opportunity, a project idea, or just want to
            connect? I'd be happy to hear from you.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-white">
              Let's build something great.
            </h3>

            <p className="mt-4 max-w-lg leading-7 text-gray-400">
              I'm interested in software development opportunities where I
              can apply my skills, collaborate with a team, and continue
              learning through real-world projects.
            </p>

            <div className="mt-8 space-y-4">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={
                      item.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="group flex items-center gap-4 rounded-xl border border-white/10 bg-[#0b1020] p-4 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm text-gray-500">{item.label}</p>
                      <p className="mt-1 break-words font-medium text-gray-200">
                        {item.value}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            <div className="mt-6 flex items-center gap-3 text-sm text-gray-400">
              <FiMapPin className="shrink-0 text-blue-400" />
              Ghaziabad, Uttar Pradesh, India
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 bg-[#0b1020] p-6 sm:p-8"
          >
            <h3 className="text-xl font-bold text-white">
              Send Me a Message
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Fill in the details below to prepare an email.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#050816] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Email
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#050816] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity / Project inquiry"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#050816] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows={4}
                  required
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#050816] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-[0_0_25px_rgba(37,99,235,0.25)]"
              >
                Prepare Email
                <FiSend size={17} />
              </button>

              {submitted && (
                <p
                  role="status"
                  className="flex items-start gap-2 text-sm leading-6 text-emerald-400"
                >
                  <FiCheckCircle className="mt-1 shrink-0" />
                  Your email app should open with the message prepared. Review
                  it and press Send to deliver it.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;