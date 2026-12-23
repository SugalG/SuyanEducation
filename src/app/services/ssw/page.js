// app/services/ssw/page.js
import AnimatedSection from "@/components/universityPlacement/AnimatedSection";
import Link from "next/link";

export const dynamic = "force-static";

export const metadata = {
  title: "SSW Visa Japan from Nepal: Training in Lalitpur | Suyan",
  description:
    "Prepare for Japan's Specified Skilled Worker visa in Kumaripati, Lalitpur. Learn the 16 fields, required tests and steps, and ask about our Japanese classes.",
};

const headingGradient =
  "bg-gradient-to-r from-red-600 via-red-500 to-blue-950 bg-clip-text text-transparent";

const eligibility = [
  "Be at least 18 years old and in good health",
  "Pass the skills test for your chosen field",
  "Pass JFT-Basic, or JLPT N4 or higher",
  "Sign an employment contract with an accepting organisation in Japan",
];

// sswOneOnly: field is available under SSW (i) only (marked * in the approved text)
const fields = [
  { name: "Nursing care", sswOneOnly: true },
  { name: "Building cleaning management" },
  { name: "Manufacture of industrial products" },
  { name: "Construction" },
  { name: "Shipbuilding and ship machinery" },
  { name: "Automobile repair and maintenance" },
  { name: "Aviation" },
  { name: "Accommodation" },
  { name: "Automobile transportation business", sswOneOnly: true },
  { name: "Railway", sswOneOnly: true },
  { name: "Agriculture" },
  { name: "Fishery and aquaculture" },
  { name: "Manufacture of food and beverages" },
  { name: "Food service" },
  { name: "Forestry", sswOneOnly: true },
  { name: "Wood industry", sswOneOnly: true },
];

const comparison = [
  { label: "Total stay", one: "Up to 5 years", two: "No limit, with renewals" },
  {
    label: "Family",
    one: "Generally not permitted",
    two: "Spouse and children, if requirements are met",
  },
  { label: "Fields", one: "All 16", two: "11" },
];

const steps = [
  "Study Japanese and choose your field.",
  "Pass the skills test and the Japanese language test.",
  "Sign an employment contract with an accepting organisation in Japan.",
  "The organisation applies for your Certificate of Eligibility.",
  "Complete Nepal's foreign employment process and apply for your visa.",
  "Travel to Japan and start work.",
];

const help = [
  "Japanese classes from N5 to N3",
  "JFT-Basic and JLPT preparation",
  "Caregiver training",
  "Guidance on requirements and documents",
];

export default function JapanSpecifiedSkilledWorker() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-red-50/30 overflow-hidden mt-24">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-red-50 to-blue-50"></div>
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-red-100/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-blue-100/20 to-transparent"></div>
        </div>

        <div className="absolute top-20 left-10 w-64 h-64 bg-red-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto">
            <AnimatedSection animation="fade-down" delay={0.2}>
              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white shadow-lg border border-gray-100 mb-8">
                <div className="flex gap-1">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                  <div className="w-3 h-3 bg-white border border-gray-300 rounded-full"></div>
                </div>
                <span className="text-lg font-semibold bg-gradient-to-r from-red-600 to-blue-950 bg-clip-text text-transparent">
                  特定技能
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={0.3}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
                <span className={headingGradient}>
                  Specified Skilled Worker (SSW) visa for Japan
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={0.4}>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                The Specified Skilled Worker visa (特定技能) lets people with the
                right skills and Japanese ability work in Japan. Suyan Education
                helps you prepare for the Japanese language requirement and
                understand each step from Nepal.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Who can apply? */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <AnimatedSection animation="fade-up" delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              <span className={headingGradient}>Who can apply?</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={0.2}>
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              <p className="text-lg font-semibold text-gray-900 mb-4">
                For SSW (i), you must:
              </p>
              <ul className="space-y-3 mb-6">
                {eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-red-50 border border-red-100 flex items-center justify-center mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    </span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 mb-6">
                Nursing care applicants must also pass the Nursing Care Japanese
                Language Evaluation Test. People who completed Technical Intern
                Training (ii) may be exempt from some tests.
              </p>
              <div className="p-4 rounded-lg bg-gradient-to-r from-red-50 to-blue-50 border border-red-100">
                <p className="text-gray-800">
                  <span className="font-semibold">Is N5 enough?</span> No. N5 is
                  a good first step, but it does not meet the SSW language
                  requirement.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* The 16 SSW fields */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection animation="fade-up" delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className={headingGradient}>The 16 SSW fields</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={0.2}>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {fields.map((field) => (
                <li
                  key={field.name}
                  className="p-4 bg-white rounded-xl border border-gray-200 hover:border-red-200 transition-colors text-gray-800"
                >
                  {field.name}
                  {field.sswOneOnly && "*"}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-gray-600 text-center max-w-3xl mx-auto">
              *SSW (i) only. Tests are not held in every country for every
              field, so check current test dates before you choose.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* SSW (i) and SSW (ii) */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <AnimatedSection animation="fade-up" delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className={headingGradient}>SSW (i) and SSW (ii)</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={0.2}>
            <div className="overflow-x-auto bg-white rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gradient-to-r from-red-50 to-blue-50">
                    <th className="p-4"><span className="sr-only">Detail</span></th>
                    <th className="p-4 font-bold text-gray-900">SSW (i)</th>
                    <th className="p-4 font-bold text-gray-900">SSW (ii)</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.label} className="border-t border-gray-100">
                      <th className="p-4 font-semibold text-gray-700">{row.label}</th>
                      <td className="p-4 text-gray-700">{row.one}</td>
                      <td className="p-4 text-gray-700">{row.two}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Steps from Nepal */}
      <section className="py-20 bg-gradient-to-b from-red-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection animation="fade-up" delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className={headingGradient}>Steps from Nepal</span>
            </h2>
          </AnimatedSection>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <li key={step}>
                <AnimatedSection animation="zoom-in" delay={index * 0.1}>
                  <div className="relative h-full bg-white rounded-2xl border border-gray-200 p-6 hover:border-red-300 hover:shadow-xl transition-all duration-500">
                    <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-gradient-to-r from-red-600 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg">
                      {index + 1}
                    </div>
                    <p className="text-gray-800 pt-2">{step}</p>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-sm text-gray-600 text-center max-w-3xl mx-auto">
            Times and costs vary by field, employer and test date. Passing the
            tests does not guarantee a job or a visa.
          </p>
        </div>
      </section>

      {/* How Suyan can help */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <AnimatedSection animation="zoom-in" delay={0.1}>
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-red-600 to-blue-600 p-1">
              <div className="bg-white rounded-3xl p-8 md:p-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
                  How Suyan can help
                </h2>
                <ul className="grid sm:grid-cols-2 gap-3 mb-6">
                  {help.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-red-50 border border-red-100 flex items-center justify-center mt-0.5">
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                      </span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-gray-700 font-semibold mb-6 text-center">
                  Suyan provides training and guidance. We do not provide job
                  placement.
                </p>
                <p className="text-lg text-gray-600 mb-8 text-center">
                  Visit us in Kumaripati, Lalitpur, or message us on WhatsApp at{" "}
                  <a
                    href="https://wa.me/9779864261506"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-red-600 hover:underline"
                  >
                    9864261506
                  </a>{" "}
                  to ask about the next class.
                </p>
                <div className="flex justify-center">
                  <Link
                    href="/contact"
                    className="px-8 py-4 bg-gradient-to-r from-red-600 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                  >
                    Contact Us
                  </Link>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="text-gray-500 text-sm text-center">
                    Rules can change. Check the latest information from Japan's
                    Ministry of Foreign Affairs before you apply.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
