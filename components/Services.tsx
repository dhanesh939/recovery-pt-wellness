import { services } from "@/content/services";

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <h2
            id="services-heading"
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-4"
          >
            Physical Therapy & Wellness Services
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Treatment is individualized based on your assessment, goals,
            clinical presentation and what is most appropriate for your
            needs. Every plan is developed around the person, not a
            template.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group rounded-lg border border-gray-200 bg-white p-6 transition-colors hover:border-teal/30 hover:bg-sand/50"
            >
              <h3 className="font-heading text-lg font-semibold text-navy mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
