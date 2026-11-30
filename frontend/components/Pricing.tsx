import Link from "next/link";

const plans = [
  {
    credits: "100 credits",
    price: "$9",
    description:
      "Up to 100 minutes of live transcription when you need it.",
    popular: false,
    features: [
      "Live transcription: 1 credit per minute",
      "Standard and detailed AI answers included",
      "Continue included - Notes and Follow-up: 2",
      "Credits valid for 365 days",
    ],
  },

  {
    credits: "250 credits",
    price: "$18",
    description:
      "Up to 4 hours 10 minutes of live transcription for interviews or a busy week.",
    popular: true,
    features: [
      "Live transcription: 1 credit per minute",
      "Standard and detailed AI answers included",
      "Interview coach",
      "Meeting intelligence",
      "Credits valid for 365 days",
    ],
  },

  {
    credits: "600 credits",
    price: "$32",
    description:
      "Up to 10 hours of live transcription for heavier use.",
    popular: false,
    features: [
      "Advanced coaching",
      "Sales intelligence",
      "Deep AI analysis",
      "Priority processing",
    ],
  },

  {
    credits: "800 credits",
    price: "$40",
    description:
      "Up to 13 hours 20 minutes of live transcription for sustained use.",
    popular: false,
    features: [
      "Everything included",
      "Premium analytics",
      "Team access",
      "Highest priority processing",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="max-w-7xl mx-auto px-6 py-24"
    >

      <div className="text-center mb-16">

        <h2 className="text-5xl font-bold mb-4">
          Pricing
        </h2>

        <p className="text-slate-400">
          Pay once. Use whenever you need.
        </p>

      </div>

      <div className="grid lg:grid-cols-4 gap-6">

        {plans.map((plan) => (
          <div
            key={plan.credits}
            className={`
              group
              relative
              bg-slate-900
              border
              rounded-3xl
              p-8
              transition-all
              duration-500
              hover:-translate-y-3
              hover:scale-105
              hover:shadow-2xl
              hover:shadow-purple-500/20
              ${
                plan.popular
                  ? "border-purple-500"
                  : "border-slate-800"
              }
            `}
          >

            {plan.popular && (
              <div
                className="
                  absolute
                  top-4
                  right-4
                  text-xs
                  text-purple-400
                  font-semibold
                "
              >
                Most popular
              </div>
            )}

            <h3 className="text-3xl font-bold mb-8">
              {plan.credits}
            </h3>

            <div className="flex items-end gap-2 mb-6">

              <span className="text-6xl font-bold">
                {plan.price}
              </span>

              <span className="text-slate-500 mb-2">
                one-time
              </span>

            </div>

            <p className="text-slate-400 mb-8 min-h-[80px]">
              {plan.description}
            </p>

            <div className="border-t border-slate-800 pt-6">

              <ul className="space-y-4">

                {plan.features.map(
                  (feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 text-slate-300"
                    >
                      <span className="text-cyan-400">
                        ✓
                      </span>

                      {feature}
                    </li>
                  )
                )}

              </ul>

            </div>

            <div
              className="
                mt-8
                opacity-0
                group-hover:opacity-100
                transition-opacity
              "
            >
              <Link
                href="/register"
                className="
                  block
                  text-center
                  bg-blue-600
                  hover:bg-blue-700
                  rounded-xl
                  py-3
                  font-semibold
                "
              >
                Get Started
              </Link>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}