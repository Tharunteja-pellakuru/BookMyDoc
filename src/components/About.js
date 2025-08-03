const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-800">
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-6 text-teal-600 text-center sm:text-left">
        About <span className="text-gray-800">BookMyDoc</span>
      </h1>

      <p className="text-base sm:text-lg mb-8 leading-relaxed text-center sm:text-left">
        <span className="font-semibold text-teal-600">BookMyDoc</span> is your
        trusted healthcare appointment partner — making it simple for patients
        to discover top doctors, book appointments instantly, and receive
        quality care from the comfort of their homes.
      </p>

      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-teal-600">
          Why Choose Us?
        </h2>
        <ul className="list-disc list-inside space-y-3 text-base sm:text-lg">
          <li>
            Search doctors by <strong>specialty</strong>,{" "}
            <strong>experience</strong>, <strong>location</strong>, and{" "}
            <strong>user reviews</strong>.
          </li>
          <li>Instant appointment booking with confirmation alerts.</li>
          <li>Easy access to manage upcoming and past appointments.</li>
          <li>
            Clean, mobile-first design for fast, responsive user experience.
          </li>
        </ul>
      </div>

      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-teal-600">Our Mission</h2>
        <p className="text-base sm:text-lg leading-relaxed">
          We are committed to making healthcare{" "}
          <span className="font-semibold text-teal-600">accessible</span>,{" "}
          <span className="font-semibold text-teal-600">transparent</span>, and{" "}
          <span className="font-semibold text-teal-600">efficient</span> by
          connecting patients and doctors through seamless digital experiences.
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4 text-teal-600">Contact Us</h2>
        <p className="text-base sm:text-lg">
          Have questions or need help? Reach us at{" "}
          <a
            href="mailto:support@bookmydoc.com"
            className="text-teal-600 underline font-medium hover:text-teal-800"
          >
            support@bookmydoc.com
          </a>
        </p>
      </div>
    </div>
  );
};

export default About;
