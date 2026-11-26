function Contact() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-blue-600 text-white text-center py-16 px-6">
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="mt-4 text-blue-100">
          Have a question? We would love to hear from you.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Get In Touch</h2>

          <p className="text-gray-500 mt-4">
            Feel free to contact us for any questions, projects, or business
            inquiries.
          </p>

          <div className="space-y-6 mt-10">
            <div>
              <h3 className="font-bold text-gray-900">Email</h3>
              <p className="text-gray-500">info@techsphere.com</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900">Phone</h3>
              <p className="text-gray-500">+93 700 000 000</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900">Address</h3>
              <p className="text-gray-500">Kabul, Afghanistan</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Message submitted!");
          }}
          className="bg-white p-8 rounded-2xl shadow-sm space-y-5"
        >
          <div>
            <label className="block font-medium mb-2">Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Subject</label>
            <input
              type="text"
              placeholder="Enter subject"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Message</label>
            <textarea
              rows="5"
              placeholder="Write your message..."
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}

export default Contact;
