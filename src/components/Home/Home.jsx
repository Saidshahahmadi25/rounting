
function Home() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-blue-600 font-semibold">
            upskill upskill upskill upskill upskill upskill upskill upskill
            upskill
          </span>

          <h1 className="text-5xl font-bold text-gray-900 mt-4 leading-tight">
            Build Your Future With
            <span className="text-blue-600"> Technology</span>
          </h1>

          <p className="text-gray-500 mt-6 text-lg leading-relaxed">
            We help businesses and individuals grow through modern technology,
            creative solutions, and innovation.
          </p>

          <div className="flex gap-4 mt-8">
            <a
              href="/about"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Learn More
            </a>

            <a
              href="/contact"
              className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div className="bg-blue-100 rounded-3xl p-8">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900"
            alt="Developer working on computer"
            className="rounded-2xl w-full shadow-lg"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">What We Offer</h2>
            <p className="text-gray-500 mt-3">
              Everything you need to grow and succeed.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Web Development",
                desc: "Build modern and responsive websites.",
              },
              {
                title: "Creative Design",
                desc: "Create beautiful and user-friendly designs.",
              },
              {
                title: "Digital Solutions",
                desc: "Transform ideas into digital products.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl mb-5" />

                <h3 className="text-xl font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="text-gray-500 mt-3">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
