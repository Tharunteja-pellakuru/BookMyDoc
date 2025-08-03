import doctors from "../data/doctors"; // path to your doctors data file
import DoctorCard from "./DoctorCard";

const DoctorsList = () => {
  return (
    <div className="py-10 px-4 md:px-12 bg-gray-50">
      <h1 className="text-3xl font-bold text-teal-600 mb-8 text-center">
        Meet Our Top Doctors
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {doctors.map((doctor, index) => (
          <DoctorCard key={index} doctor={doctor} />
        ))}
      </div>
    </div>
  );
};

export default DoctorsList;
