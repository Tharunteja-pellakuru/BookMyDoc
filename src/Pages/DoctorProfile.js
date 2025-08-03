import { useParams } from "react-router-dom";
import doctors from "../data/doctors.js";
import { useState, useMemo } from "react";
import { useAppointments } from "../context/AppointmentContext.js";

// Convert "10:00 AM" to "10:00"
const convertTo24Hour = (timeStr) => {
  const [time, modifier] = timeStr.trim().split(" ");
  let [hours, minutes] = time.split(":");

  if (modifier === "PM" && hours !== "12") hours = parseInt(hours) + 12;
  if (modifier === "AM" && hours === "12") hours = "00";

  return `${hours.toString().padStart(2, "0")}:${minutes}`;
};

// Convert date to weekday abbreviation
const getWeekAbbr = (dateStr) => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return days[new Date(dateStr).getDay()];
};

const DoctorProfile = () => {
  const { id } = useParams();
  const doctor = doctors.find((doc) => doc.id?.toString() === id);
  const { bookAppointment } = useAppointments();

  const [formData, setFormData] = useState({ name: "", date: "", time: "" });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!doctor.isAvailable) {
      alert("Doctor is currently not available");
      return;
    }

    const selectedDay = getWeekAbbr(formData.date);
    const [daysRange] = doctor.availability.split(",");
    const [startDay, endDay] = daysRange.split("-").map((d) => d.trim());

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const startIdx = days.indexOf(startDay);
    const endIdx = days.indexOf(endDay);
    const currentIdx = days.indexOf(selectedDay);

    const validDay =
      startIdx <= endIdx
        ? currentIdx >= startIdx && currentIdx <= endIdx
        : currentIdx >= startIdx || currentIdx <= endIdx;

    if (!validDay) {
      alert(`Doctor is not available on ${selectedDay}`);
      return;
    }

    const appointment = {
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      image: doctor.image,
      location: doctor.location,
      userName: formData.name,
      date: formData.date,
      time: formData.time,
    };

    bookAppointment(appointment);
    alert(
      `Appointment booked with Dr. ${doctor.name} on ${formData.date} at ${formData.time}`
    );
    setFormData({ name: "", date: "", time: "" });
  };

  const { minTime, maxTime } = useMemo(() => {
    const timeStr = doctor?.availability.split(",")[1]?.trim();
    if (!timeStr) return { minTime: "00:00", maxTime: "23:59" };
    const [start, end] = timeStr
      .split("-")
      .map((t) => convertTo24Hour(t.trim()));
    return { minTime: start, maxTime: end };
  }, [doctor]);

  if (!doctor) return <p className="text-center mt-10">Doctor not found</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white shadow rounded-xl p-6 mb-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Doctor Info */}
        <div>
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover rounded-lg mb-4"
          />
          <h2 className="text-2xl sm:text-3xl font-bold text-teal-600 mb-2">
            {doctor.name}
          </h2>
          <p className="text-base sm:text-lg">
            {doctor.specialty} - {doctor.experience}+ yrs
          </p>
          <p className="text-gray-600">{doctor.location}</p>
          <p className="text-gray-600 mt-2">
            <strong>Availability:</strong> {doctor.availability}
          </p>
          <p
            className={`mt-2 font-semibold ${
              doctor.isAvailable ? "text-green-600" : "text-red-600"
            }`}
          >
            {doctor.isAvailable ? "Available" : "Not Available"}
          </p>
        </div>

        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 rounded-xl p-6 space-y-4 shadow-inner"
        >
          <h3 className="text-xl sm:text-2xl font-semibold mb-4">
            Book Appointment
          </h3>

          <div>
            <label className="block mb-1 font-medium">Your Name</label>
            <input
              type="text"
              name="name"
              required
              className="w-full border rounded p-2"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Select Date</label>
            <input
              type="date"
              name="date"
              required
              min={new Date().toISOString().split("T")[0]}
              className="w-full border rounded p-2"
              value={formData.date}
              onChange={handleChange}
            />
            {formData.date && (
              <p className="text-sm text-gray-500 mt-1">
                Selected day: <strong>{getWeekAbbr(formData.date)}</strong>
              </p>
            )}
          </div>

          <div>
            <label className=" mb-1 font-medium flex justify-between items-center">
              <span>Select Time</span>
              <span className="text-sm text-gray-500 font-normal">
                ({minTime} - {maxTime})
              </span>
            </label>
            <input
              type="time"
              name="time"
              required
              className="w-full border rounded p-2"
              value={formData.time}
              onChange={handleChange}
              min={minTime}
              max={maxTime}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-2 rounded hover:bg-teal-700 transition"
          >
            Confirm Appointment
          </button>
        </form>
      </div>
    </div>
  );
};

export default DoctorProfile;
