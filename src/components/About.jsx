import { motion } from "framer-motion";
import { FiCode, FiTarget, FiBookOpen } from "react-icons/fi";

const About = () => {
const highlights = [
{
icon: <FiCode size={23} />,
title: "Full Stack Development",
description:
"Building web applications using frontend and backend technologies.",
},
{
icon: <FiTarget size={23} />,
title: "Problem Solving",
description:
"Improving my programming and logical thinking through regular practice.",
},
{
icon: <FiBookOpen size={23} />,
title: "Continuous Learning",
description:
"Exploring new technologies and applying what I learn through projects.",
},
];

return (
<section id="about" className="bg-[#080d1c] px-6 py-24 lg:px-10">
<div className="mx-auto max-w-7xl">
<motion.div
initial={{ opacity: 0, y: 25 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.2 }}
transition={{ duration: 0.6 }}
>
<p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
Get to know me
</p>

      <h2 className="text-3xl font-bold text-white sm:text-4xl">
        About <span className="text-blue-400">Me</span>
      </h2>

      <div className="mt-5 h-1 w-16 rounded-full bg-blue-500" />
    </motion.div>

    <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-start">
      <motion.div
        initial={{ opacity: 0, x: -25 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-lg leading-8 text-gray-300">
          Hi, I'm <span className="font-semibold text-white">Sarthak</span>,
          a Computer Science and Engineering student passionate about web
          development and building useful digital products.
        </p>

        <p className="mt-5 leading-8 text-gray-400">
          I work with technologies across the MERN stack and enjoy turning
          ideas into functional web applications. Through my projects, I'm
          developing my skills in frontend interfaces, backend development,
          database integration, and API connectivity.
        </p>

        <p className="mt-5 leading-8 text-gray-400">
          I'm continuously improving my technical skills and looking for
          opportunities to contribute to real-world projects, learn from
          experienced developers, and grow as a software professional.
        </p>
      </motion.div>

      <div className="grid gap-5">
        {highlights.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
            className="group flex gap-5 rounded-2xl border border-white/10 bg-[#0c1223] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
              {item.icon}
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
</section>

);
};

export default About;