function SupportedDocuments() {
  const documents = [
    {
      icon: "🏠",
      title: "Rental Agreement",
      description:
        "Understand clauses, responsibilities, payments, and hidden risks before signing.",
    },
    {
      icon: "🏥",
      title: "Medical Report",
      description:
        "Convert complex medical terms into simple explanations and key insights.",
    },
    {
      icon: "📄",
      title: "Government Notice",
      description:
        "Understand important actions, deadlines, and what the notice means.",
    },
  ];

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Try These Documents
          </h2>

          <p className="mt-4 text-slate-600">
            Upload important documents and get clear AI-powered explanations.
          </p>
        </div>


        <div className="grid gap-6 md:grid-cols-3">
          {documents.map((document) => (
            <div
              key={document.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition"
            >
              <div className="text-5xl">
                {document.icon}
              </div>

              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                {document.title}
              </h3>

              <p className="mt-3 text-slate-600 leading-7">
                {document.description}
              </p>

              <button className="mt-6 text-blue-600 font-medium hover:text-blue-700">
                Try Sample →
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default SupportedDocuments;