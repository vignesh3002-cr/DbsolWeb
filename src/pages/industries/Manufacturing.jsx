import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"
import Testimonials from "../../components/Testimonial" 
import {
  FaIndustry,
  FaCogs,
  FaBoxes,
  FaChartLine,
  FaRobot,
  FaTruck,
  FaClipboardList,
  FaCog,
  FaArrowRight,
} from "react-icons/fa"
import { HashLink } from "react-router-hash-link"

export default function Manufacturing() {
  const challenges = [
    "Lack of real-time shop-floor visibility",
    "Disconnected ERP and production systems",
    "Inefficient production planning",
    "Rising operational and logistics costs",
  ]

  const solutions = [
    {
      icon: FaIndustry,
      title: "Smart Factory Enablement",
      desc: "Connect machines, systems, and people with intelligent manufacturing platforms.",
    },
    {
      icon: FaCogs,
      title: "Production Optimization",
      desc: "Improve throughput and reduce downtime using advanced planning & scheduling.",
    },
    {
      icon: FaBoxes,
      title: "Inventory Intelligence",
      desc: "Real-time inventory visibility across warehouses and plants.",
    },
    {
      icon: FaTruck ,
      title: "Supply Chain Visibility",
      desc: "End-to-end transparency from suppliers to customers.",
    },
    {
      icon: FaChartLine,
      title: "Predictive Analytics",
      desc: "Forecast demand and prevent disruptions with AI-driven insights.",
    },
    {
      icon: FaRobot,
      title: "Automation & Robotics",
      desc: "Integrate robotics and automation for faster, safer operations.",
    },
  ]

  const implementationSteps = [
    "Business process assessment and production requirement mapping",
    "ERP and production workflow design",
    "System configuration, integrations, and workflow testing",
    "Data migration and user training",
    "Go-live support and continuous optimization",
  ]

  const faqs = [
    {
      q: "How can Dynamics 365 support manufacturing operations?",
      a: "Dynamics 365 can connect production, inventory, finance, and supply chain workflows to improve operational visibility and coordination.",
    },
    {
      q: "Can manufacturing systems be integrated with ERP?",
      a: "Integration requirements depend on the systems and processes in place. DBSol can assess those requirements and plan relevant connections during implementation.",
    },
    {
      q: "Can Dynamics 365 help improve production planning?",
      a: "Connected production and inventory information can support planning and scheduling decisions. The solution should be configured around each manufacturer's processes and requirements.",
    },
    {
      q: "Do you provide support after go-live?",
      a: "Yes. DBSol provides post-go-live support, training, and optimization to help teams continue improving their operations.",
    },
  ]

  const cases = [
    {
      id: "manufacturing",
      title: "Manufacturing ERP Implementation",
      industry: "Manufacturing",
      desc: "Implemented Dynamics 365 to unify plant-floor and finance systems.",
      result: "40% improvement in operational efficiency",
      image: "/images/Manufacturing.jpg",
      tag: "bg-blue-200 text-blue-900",
    },
  ]

  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/MIS_1.jpg"
            className="w-full h-full object-cover"
            alt="Manufacturing"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-40 text-white">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-4xl font-bold max-w-3xl"
          >
           Microsoft Dynamics 365 Solutions for Manufacturing
          </motion.h1>

          <p className="mt-6 max-w-3xl text-md leading-8 text-gray-200">
           DBSol Technologies helps manufacturers enhance productivity, improve supply chain visibility, and automate business processes through Microsoft Dynamics 365. Our solutions provide real-time insights, intelligent planning, and connected manufacturing operations to drive sustainable growth and operational excellence.
          </p>

          <div className="mt-10 flex gap-4">
            <Link
              to="/contact-us/"
              className="px-8 py-4 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Talk to Experts
            </Link>
            <HashLink
              to="#case-studies"
              className="px-8 py-4 border border-white/30 rounded-lg hover:bg-white/10 transition"
            >
              View Case Studies
            </HashLink>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-gray-800">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-5 text-2xl font-bold text-gray-900 dark:text-white lg:text-3xl">
                Common Challenges in Manufacturing Operations
              </h2>
              <ul className="space-y-4 text-md text-gray-700 dark:text-gray-200">
                {challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-slate-50 p-8 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
              <div className="mb-5 flex items-center gap-3">
                <FaClipboardList className="text-2xl text-blue-600" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Why manufacturing workflows lose visibility
                </h3>
              </div>
              <p className="text-md leading-8 text-gray-600 dark:text-gray-300">
                Disconnected production, inventory and finance systems make it
                harder to coordinate planning, track activity across facilities
                and respond to operational changes. Connected workflows provide
                teams with a clearer view of manufacturing performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-10 text-center text-2xl font-bold text-gray-900 dark:text-white lg:text-3xl">
            How Dynamics 365 Improves Manufacturing Visibility
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              "Connect production, inventory and finance information across operations",
              "Improve visibility into production plans and inventory levels",
              "Use operational data to support forecasting and decision-making",
            ].map((item) => (
              <motion.div
                whileHover={{ y: -4 }}
                key={item}
                className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 dark:bg-gray-800 dark:ring-slate-700"
              >
                <FaChartLine className="mb-4 text-3xl text-blue-600" />
                <p className="text-md leading-7 text-gray-700 dark:text-gray-200">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-2xl font-bold text-gray-900 dark:text-white lg:text-3xl">
            Production and Inventory Management
          </h2>
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {solutions.slice(0, 3).map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="rounded-2xl bg-white p-8 shadow-lg dark:bg-gray-800">
                  <Icon className="mb-5 text-3xl text-blue-600" />
                  <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="text-md leading-7 text-gray-600 dark:text-gray-300">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-gray-800">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-2xl font-bold text-gray-900 dark:text-white lg:text-3xl">
            Supply Chain and Operational Intelligence
          </h2>
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {solutions.slice(3).map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="rounded-2xl bg-slate-50 p-8 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
                  <Icon className="mb-5 text-3xl text-blue-600" />
                  <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="text-base leading-7 text-gray-600 dark:text-gray-300">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-10 text-center text-2xl font-bold text-gray-900 dark:text-white lg:text-3xl">
            Our Implementation Approach
          </h2>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {implementationSteps.map((step, index) => (
              <div key={step} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-gray-800 dark:ring-slate-700">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                  {index + 1}
                </div>
                <p className="text-base leading-7 text-gray-700 dark:text-gray-200">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white lg:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="hidden items-center gap-2 text-blue-600 md:flex">
            <FaCog />
            <span className="font-medium">Manufacturing ERP expertise</span>
          </div>
        </div>
        <div className="space-y-5">
          {faqs.map((faq) => (
            <div key={faq.q} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-gray-800 dark:ring-slate-700">
              <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">{faq.q}</h3>
              <p className="text-base leading-7 text-gray-600 dark:text-gray-300">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-10 text-white shadow-xl">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">Manufacturing transformation</p>
              <h2 className="text-2xl font-bold">Ready to modernize your manufacturing operations?</h2>
            </div>
            <Link
              to="/contact-us/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Talk to Our Experts <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section id="case-studies" className="mx-auto max-w-5xl px-6 pb-20">
        <p className="mb-2 text-xs font-medium uppercase tracking-[2px] text-gray-500">Case Study</p>
        <h2 className="mb-8 text-2xl font-bold text-gray-900 dark:text-white">Featured Project</h2>
        <div className="grid gap-6">
          {cases.map((item, index) => (
            <Link to={`/case-studies/${item.id}/`} key={item.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="relative h-44">
                  <img src={item.image} className="h-full w-full object-cover" alt={item.title} loading="lazy" decoding="async" width="800" height="176" />
                  <span className={`absolute bottom-3 left-4 rounded-full px-3 py-1 text-xs font-medium ${item.tag}`}>
                    {item.industry}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">{item.desc}</p>
                  <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {item.result}
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
          <Testimonials limit={2} />
        </div>
      </section>

      <Footer />
    </div>
  )
}