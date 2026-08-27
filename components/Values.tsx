const values = [
  {
    title: "Evidence Over Hype",
    description:
      "Recommendations should reflect credible evidence, clinical reasoning and individual context.",
  },
  {
    title: "Empowerment Over Fear",
    description:
      "Education should help people better understand their bodies rather than become unnecessarily afraid of movement.",
  },
  {
    title: "Personalized Over Standardized",
    description:
      "Care should reflect the person's goals, needs, abilities and circumstances.",
  },
  {
    title: "Integrity Always",
    description:
      "Education, recommendations, services and future partnerships should protect patient trust.",
  },
];

export default function Values() {
  return (
    <section className="py-20 sm:py-28 bg-sand" aria-labelledby="values-heading">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2
          id="values-heading"
          className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-12"
        >
          Core Values
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-lg border border-gray-200 bg-white p-6"
            >
              <h3 className="font-heading text-lg font-semibold text-navy mb-2">
                {value.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
