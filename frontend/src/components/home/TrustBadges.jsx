function TrustBadges() {
  const badges = [
    {
      icon: "⚡",
      title: "AI Powered",
      description: "Smart explanations in plain language",
    },
    {
      icon: "🔒",
      title: "Private",
      description: "Documents stay secure during analysis",
    },
    {
      icon: "⏱",
      title: "Fast",
      description: "Results in just a few seconds",
    },
  ];

  return (
    <section className="py-16 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3">
        {badges.map((badge) => (
          <div
            key={badge.title}
            className="bg-white rounded-xl shadow-sm p-6 text-center border border-slate-200"
          >
            <div className="text-4xl">{badge.icon}</div>

            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              {badge.title}
            </h3>

            <p className="mt-2 text-slate-600">
              {badge.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TrustBadges;