import { useAppointments } from "../context/AppointmentContext";

const Appointments = () => {
  const { appointments, cancelAppointment } = useAppointments();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h2 className="text-3xl font-bold mb-8 text-teal-600 text-center sm:text-left">
        My Appointments
      </h2>

      {appointments.length === 0 ? (
        <p className="text-gray-600 text-center">No appointments booked yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {appointments.map((appt, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md p-4 flex flex-col justify-between"
            >
              <img
                src={appt.image}
                alt={appt.doctorName}
                className="h-40 w-full object-cover rounded-lg mb-4"
              />
              <div className="space-y-1 text-sm sm:text-base">
                <h3 className="text-lg font-bold text-teal-600">
                  {appt.doctorName}
                </h3>
                <p>{appt.specialty}</p>
                <p className="text-gray-600">{appt.location}</p>
                <p>
                  <span className="font-medium">Patient:</span> {appt.userName}
                </p>
                <p>
                  <span className="font-medium">Date:</span> {appt.date}
                </p>
                <p>
                  <span className="font-medium">Time:</span> {appt.time}
                </p>
              </div>

              <button
                onClick={() => cancelAppointment(idx)}
                className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-md transition duration-200"
              >
                Cancel Appointment
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Appointments;
