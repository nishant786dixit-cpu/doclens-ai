function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "📤",
      title: "Upload Document",
      description:
        "Upload your legal, medical, or government document securely.",
    },
    {
      number: "02",
      icon: "🧠",
      title: "AI Analysis",
      description:
        "Our AI understands the content and identifies important details.",
    },
    {
      number: "03",
      icon: "📋",
      title: "Get Insights",
      description:
        "Receive simple explanations, risks, and key takeaways.",
    },
  ];

  return (
    <section className="py-16 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            How It Works
          </h2>

          <p className="mt-4 text-slate-600">
            Understand your documents in three simple steps.
          </p>
        </div>


        <div className="grid gap-8 md:grid-cols-3">

          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-2xl p-6 text-center border border-slate-200"
            >

              <div className="text-sm font-bold text-blue-600">
                {step.number}
              </div>

              <div className="text-5xl mt-4">
                {step.icon}
              </div>

              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-3 text-slate-600 leading-7">
                {step.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;