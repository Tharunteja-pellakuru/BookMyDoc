import DoctorsList from "../components/DoctorsList";
import ImageCarousel from "../components/ImageCarousel";

const HomePage = () => {
  return (
    <>
      <ImageCarousel />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-800">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-6 text-teal-600 text-center sm:text-left">
          Welcome to BookMyDoc
        </h1>

        <p className="text-base sm:text-lg mb-8 text-center sm:text-left leading-relaxed">
          Booking a doctor’s appointment has never been this easy! With{" "}
          <span className="font-semibold text-teal-600">BookMyDoc</span>, you
          can quickly find trusted healthcare professionals, check their
          availability, and confirm your visit in just a few clicks.
        </p>

        <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-teal-600">
          How to Book an Appointment:
        </h2>

        <ol className="list-decimal list-inside space-y-5 text-base sm:text-lg">
          <li>
            <span className="font-medium text-teal-600">
              Search for Doctors:
            </span>{" "}
            Use our search bar to find doctors by specialty (e.g., cardiologist,
            dermatologist), location, or name.
          </li>
          <li>
            <span className="font-medium text-teal-600">
              View Doctor Profiles:
            </span>{" "}
            Check doctor details, ratings, available slots, and consultation
            fees.
          </li>
          <li>
            <span className="font-medium text-teal-600">Select a Slot:</span>{" "}
            Choose a convenient time from the doctor’s available schedule.
          </li>
          <li>
            <span className="font-medium text-teal-600">
              Confirm Appointment:
            </span>{" "}
            Enter your details and confirm your booking. You’ll get a
            confirmation via email or SMS.
          </li>
          <li>
            <span className="font-medium text-teal-600">
              Visit or Join Online:
            </span>{" "}
            Arrive at the clinic on time or join the video consultation link
            sent to you.
          </li>
        </ol>

        <div className="mt-10 text-center sm:text-left">
          <p className="text-lg sm:text-xl font-semibold text-teal-600">
            Stay healthy, stay informed — Book smarter with BookMyDoc.
          </p>
        </div>
      </div>

      <DoctorsList />
    </>
  );
};

export default HomePage;
