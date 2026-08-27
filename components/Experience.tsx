const timeline = [
  {
    region: "Texas",
    role: "Physical Therapist",
    period: "2024 — Present",
    description:
      "Outpatient rehabilitation experience beginning in 2024.",
    employers: ["Vista Physical Therapy", "Peak Physical Therapy"],
  },
  {
    region: "New York",
    role: "Physical Therapist",
    period: "",
    description: "Professional rehabilitation experience.",
    employers: ["Theradynamics", "ProHealth & Fitness PT/OT"],
  },
  {
    region: "Earlier Rehabilitation Experience",
    role: "Physical Therapist Assistant",
    period: "",
    description:
      "Physical Therapist Assistant experience in New York and Ontario.",
    employers: [],
  },
  {
    region: "Canada",
    role: "Rehabilitation",
    period: "",
    description: "Rehabilitation experience in Ontario.",
    employers: ["Health Plus Physiotherapy", "Derry Road Physiotherapy"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 bg-sand" aria-labelledby="experience-heading">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <h2
            id="experience-heading"
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-4"
          >
            Professional Experience
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Clinical experience spanning outpatient rehabilitation,
            orthopedic care, therapeutic exercise and patient education
            across multiple regions.
          </p>
        </div>

        <div className="space-y-6">
          {timeline.map((item) => (
            <div
              key={item.region}
              className="rounded-lg border border-gray-200 bg-white p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                <h3 className="font-heading text-lg font-semibold text-navy">
                  {item.region}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-teal">
                    {item.role}
                  </span>
                  {item.period && (
                    <>
                      <span className="text-gray-300" aria-hidden="true">
                        &bull;
                      </span>
                      <span className="text-sm text-gray-500">
                        {item.period}
                      </span>
                    </>
                  )}
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                {item.description}
              </p>
              {item.employers.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {item.employers.map((employer) => (
                    <li
                      key={employer}
                      className="text-xs font-medium text-gray-500 bg-gray-100 rounded-full px-3 py-1"
                    >
                      {employer}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
