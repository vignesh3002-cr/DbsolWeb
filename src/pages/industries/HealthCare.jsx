import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { HashLink } from "react-router-hash-link"
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"
import Testimonials from "../../components/Testimonial"
import { Helmet } from "react-helmet-async"

import {
  FaHospital,
  FaUserMd,
  FaHeartbeat,
  FaShieldAlt,
  FaDatabase,
  FaChartLine,
  FaClipboardList,
  FaCog,
  FaArrowRight,
} from "react-icons/fa"

export default function Healthcare() {

  const healthcareWorkflows = [
    { title: "Hospital and clinic operations", desc: "Connect finance and back-office workflows across facilities, departments and care teams. Improve coordination for purchasing, supplies, billing and operational reporting." },
    { title: "Healthcare procurement", desc: "Standardise purchasing workflows, approvals and supplier records. Track spend and purchasing activity to support timely access to the supplies teams need." },
    { title: "Healthcare inventory management", desc: "Improve visibility of stock across sites and stores, monitor replenishment needs and coordinate inventory records with procurement and finance." },
    { title: "Healthcare financial management", desc: "Bring budgets, payables, receivables and financial reporting into connected workflows to support clearer oversight of costs and operational performance." },
  ]

  const healthcareFaqs = [
    { q: "What are healthcare ERP solutions used for?", a: "Healthcare ERP solutions connect back-office processes such as finance, procurement, inventory and operational reporting. They can help hospitals, clinics and healthcare suppliers improve coordination and visibility." },
    { q: "How can Dynamics 365 support healthcare organisations?", a: "Dynamics 365 can support connected finance, purchasing, inventory and reporting workflows. The right configuration depends on each organisation’s systems, processes and integration requirements." },
    { q: "Can DBSol help with healthcare ERP implementation and integration?", a: "DBSol can assess requirements, plan implementation, configure relevant workflows, support data migration and coordinate integrations with existing business systems." },
    { q: "Does a healthcare ERP replace clinical systems?", a: "An ERP typically supports business operations such as finance, procurement and inventory. Clinical and patient record systems have separate needs, so integration scope should be defined during discovery." },
  ]

  const solutions = [
    {
      icon: FaHospital,
      title: "Hospital Management Systems",
      desc: "Integrated platforms to streamline hospital operations and patient care.",
    },
    {
      icon: FaUserMd,
      title: "Digital Patient Records",
      desc: "Secure electronic health records with real-time patient data access.",
    },
    {
      icon: FaHeartbeat,
      title: "Remote Healthcare Services",
      desc: "Telemedicine and remote patient monitoring solutions.",
    },
    {
      icon: FaShieldAlt,
      title: "Healthcare Data Security",
      desc: "Advanced security frameworks to protect sensitive medical data.",
    },
    {
      icon: FaDatabase,
      title: "Healthcare Data Platforms",
      desc: "Centralized data platforms for analytics and interoperability.",
    },
    {
      icon: FaChartLine,
      title: "Medical Analytics",
      desc: "Insights-driven analytics to improve treatment and operations.",
    },
  ]

  const cases = [
    {
      id: "healthcare",
      title: "Healthcare ERP Transformation",
      industry: "Healthcare",
      desc: "Implemented ERP automation and analytics for hospital operations.",
      result: "50% faster reporting & improved patient outcomes",
      image: "/images/HC_2.jpg",
      tag: "bg-rose-200 text-rose-900",
    },
  ]

  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      <Helmet>
        <title>Dynamics 365 for Healthcare Organisations | DBSol Technologies</title>
        <meta name="description" content="Explore healthcare ERP solutions from DBSol. Connect financial management, procurement, inventory and operational workflows with Microsoft Dynamics 365." />
        <link rel="canonical" href="https://www.dbsoltechnologies.com/industries/healthcare/" />
      </Helmet>
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/HC_1.jpg"
            alt="Healthcare Technology"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-40 text-white">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl text-4xl font-black tracking-tight lg:text-4xl"
          >
            Microsoft Dynamics 365 Solutions for Healthcare Organisations
          </motion.h1>

          <p className="mt-6 max-w-3xl text-md leading-8 text-gray-200">
            DBSol Technologies helps healthcare organisations streamline
            financial management, procurement, inventory and operational
            processes through Microsoft Dynamics 365. Our ERP solutions support hospitals, clinics and healthcare suppliers with integrated business workflows, improved reporting and better operational visibility.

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
                Common Challenges in Healthcare Operations
              </h2>
              <ul className="space-y-4 text-md text-gray-700 dark:text-gray-200">
                {[
                  "Coordinating finance, purchasing and inventory across hospitals, clinics and multiple locations",
                  "Maintaining visibility of healthcare supplies, stock levels and replenishment needs",
                  "Reducing manual hand-offs between procurement, operations and finance teams",
                  "Producing timely financial and operational reports from disconnected systems",
                ].map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-slate-50 p-8 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
              <div className="mb-5 flex items-center gap-3">
                <FaClipboardList className="text-2xl text-blue-600" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Why healthcare workflows become disconnected
                </h3>
              </div>
              <p className="text-md leading-8 text-gray-600 dark:text-gray-300">
                Hospitals, clinics and suppliers often coordinate purchasing,
                inventory and financial processes across multiple teams and
                systems. Fragmented records can make it harder to track costs,
                supplies and operational performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-10 text-center text-2xl font-bold text-gray-900 dark:text-white lg:text-3xl">
            How Dynamics 365 Improves Healthcare Operations
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              "Connect finance, procurement and inventory workflows across facilities",
              "Improve visibility into purchasing, supply levels and replenishment needs",
              "Bring operational and financial information together for reporting",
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
            Healthcare Technology Capabilities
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
            Healthcare Data, Security and Analytics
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
            Financial Management and Procurement Automation
          </h2>
          <p className="mx-auto mb-10 max-w-3xl text-center leading-relaxed text-gray-600 dark:text-gray-300">
            Healthcare financial management connects budgets, purchasing,
            supplier activity and reporting. Procurement and inventory
            workflows help teams coordinate requisitions, approvals, stock and
            replenishment across locations.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {healthcareWorkflows.map((item) => (
              <article key={item.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-gray-800 dark:ring-slate-700">
                <h3 className="mb-3 font-bold text-gray-900 dark:text-white">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-10 text-center text-2xl font-bold text-gray-900 dark:text-white lg:text-3xl">
            Healthcare ERP Implementation and Integration
          </h2>
          <p className="mx-auto mb-10 max-w-3xl text-center leading-relaxed text-gray-600 dark:text-gray-300">
            DBSol works with healthcare stakeholders to define practical scope,
            connect relevant workflows and plan adoption around operational
            requirements. Implementation includes discovery, solution design,
            configuration, migration, integration planning, user testing and
            go-live support.
          </p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {[
              "Healthcare process assessment and requirement mapping",
              "ERP and reporting design for healthcare operations",
              "System configuration, integrations and workflow testing",
              "Data migration, user training and adoption planning",
              "Go-live support and continuous optimization",
            ].map((step, index) => (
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
            <span className="font-medium">Healthcare ERP expertise</span>
          </div>
        </div>
        <div className="space-y-5">
          {healthcareFaqs.map(({ q, a }) => (
            <div key={q} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-gray-800 dark:ring-slate-700">
              <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">{q}</h3>
              <p className="text-base leading-7 text-gray-600 dark:text-gray-300">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-10 text-white shadow-xl">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">Healthcare transformation</p>
              <h2 className="text-2xl font-bold">Ready to connect your healthcare operations?</h2>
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
