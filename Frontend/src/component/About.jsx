function About() {
  const features = [
    {
      icon: "🚚",
      title: "Fast Delivery",
      description: "We ensure your orders reach you quickly and safely, every time.",
    },
    {
      icon: "💎",
      title: "Premium Quality",
      description: "Our products are curated to provide the best quality and reliability.",
    },
    {
      icon: "📞",
      title: "24/7 Support",
      description: "Our friendly support team is available anytime to assist you.",
    },
    {
      icon: "🛒",
      title: "Wide Selection",
      description: "Explore a wide variety of products across multiple categories.",
    },
    {
      icon: "💳",
      title: "Secure Payments",
      description: "Safe and reliable payment methods for a worry-free shopping experience.",
    },
    {
      icon: "🎁",
      title: "Great Deals",
      description: "Enjoy exclusive offers and discounts on your favorite products.",
    },
  ];

  return (
    <section className="bg-white py-20 px-6 md:px-20">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
          About Ecommerities
        </h2>
        <p className="text-gray-600 text-lg">
          Ecommerities is your ultimate online shopping destination. We focus on speed, quality, and customer satisfaction to provide the best online shopping experience.
        </p>
      </div>

      {/* Cards */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-br from-blue-100 via-cyan-100 to-white rounded-xl shadow-lg p-8 text-center transform hover:-translate-y-3 transition-all duration-500 hover:shadow-2xl cursor-pointer"
          >
            <div className="text-5xl mb-4">{feature.icon}</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
