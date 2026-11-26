function About() {
  return (
    <div className="bg-white">
      <section className="bg-blue-600 text-white py-20 text-center px-6">
        <h1 className="text-5xl font-bold">About Us</h1>
        <p className="mt-4 text-blue-100 text-lg">
          Learn more about our company and our vision.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
          alt="Our team working together"
          className="rounded-2xl shadow-lg w-full"
        />

        <div>
          <span className="text-blue-600 font-semibold">Who We Are</span>

          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            We Build Ideas Into Reality
          </h2>

          <p className="text-gray-500 mt-6 leading-relaxed">
            We are a team passionate about technology, innovation, and
            creativity. Our goal is to provide modern digital solutions that
            help people and businesses succeed.
          </p>

          <p className="text-gray-500 mt-4 leading-relaxed">
            We believe in continuous learning, teamwork, and building meaningful
            digital experiences.
          </p>

          <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Our Mission
          </button>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
          {[
            { number: "5+", title: "Years Experience" },
            { number: "100+", title: "Projects Completed" },
            { number: "50+", title: "Happy Clients" },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="text-4xl font-bold text-blue-600">
                {item.number}
              </h3>
              <p className="text-gray-500 mt-2">{item.title}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
