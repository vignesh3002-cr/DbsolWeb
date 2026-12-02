import { Link } from "react-router-dom"

export default function StickyCTA() {
  return (
    <Link
      to="/contact-us/"
      className="fixed bottom-6 right-6 z-40 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      Talk to Our Dynamic Experts
    </Link>
  )
}
