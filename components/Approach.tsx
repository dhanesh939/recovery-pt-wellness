const steps = [
  {
    number: "01",
    title: "Assess",
    description:
      "Understand your history, movement, goals, functional needs and what matters most to you.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Develop an individualized strategy combining education, movement, exercise and appropriate treatment techniques.",
  },
  {
    number: "03",
    title: "Progress",
    description:
      "Adapt the plan as your capacity changes so you can work toward meaningful activity, greater confidence and long-term independence.",
  },
];

export default function Approach() {
  return (
    <section id="approach" className="py-20 sm:py-28 bg-white" aria-labelledby="approach-heading">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <h2
            id="approach-heading"
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-4"
          >
            A Clearer Path Forward
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div
                  className="hidden sm:block absolute top-8 left-[calc(100%+0.5rem)] w-[calc(100%-4rem)] h-px bg-gray-200"
                  aria-hidden="true"
                />
              )}
              <div className="mb-4">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-sand text-teal font-heading font-bold text-lg">
                  {step.number}
                </span>
              </div>
              <h3 className="font-heading text-xl font-semibold text-navy mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
