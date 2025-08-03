import { useNavigate } from "react-router-dom";

const DoctorCard = ({ doctor }) => {
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    navigate(`/doctor/${doctor.id}`);
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-5 w-full max-w-xs sm:max-w-sm lg:max-w-md transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-full h-52 sm:h-56 object-cover rounded-xl mb-4"
      />

      <div className="flex justify-between items-start mb-3 gap-4">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-teal-600">{doctor.name}</h2>
          <p className="text-gray-800 font-medium">{doctor.specialty}</p>
          <p className="text-gray-600 text-sm">{doctor.location}</p>
          <p className="text-gray-500 text-sm">
            {doctor.experience}+ years experience
          </p>
          <p className="text-sm text-gray-500 mt-1">
            <span className="font-semibold">Timing:</span> {doctor.availability}
          </p>
        </div>

        <span
          className={`px-2 py-1 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap ${
            doctor.isAvailable
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-600"
          }`}
        >
          {doctor.isAvailable ? "Available" : "Not Available"}
        </span>
      </div>

      <button
        onClick={handleBookAppointment}
        disabled={!doctor.isAvailable}
        className="w-full mt-3 py-2 px-4 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        Book Appointment
      </button>
    </div>
  );
};

export default DoctorCard;
