export default function Mission() {
  return (
    <section className="py-16 sm:py-20 bg-white" aria-labelledby="mission-heading">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Mission */}
          <div>
            <h2
              id="mission-heading"
              className="font-heading text-sm font-semibold tracking-wide uppercase text-teal mb-4"
            >
              Mission
            </h2>
            <blockquote className="border-l-2 border-teal/30 pl-5">
              <p className="text-lg text-charcoal leading-relaxed font-medium">
                To help busy adults understand pain, move with confidence,
                and build stronger, healthier lives through practical,
                evidence-informed physical therapy education.
              </p>
            </blockquote>
          </div>

          {/* Vision */}
          <div>
            <h2 className="font-heading text-sm font-semibold tracking-wide uppercase text-teal mb-4">
              Vision
            </h2>
            <blockquote className="border-l-2 border-teal/30 pl-5">
              <p className="text-lg text-charcoal leading-relaxed font-medium">
                To create a world where fewer people live with unnecessary
                pain by making trustworthy, evidence-informed physical
                therapy education accessible, practical, and empowering
                for everyone.
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
