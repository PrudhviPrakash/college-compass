import { useParams } from "react-router-dom";
import { colleges } from "../data/colleges";
import Navbar from "../components/Navbar";

export default function CollegeDetails() {
  const { id } = useParams();

  const college = colleges.find(
    (c) => c.id === Number(id)
  );

  if (!college) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          College Not Found
        </h1>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div className="bg-gray-100 min-h-screen">

        {/* Banner */}
        <div className="relative">
          <img
            src={college.image}
            alt={college.name}
            className="w-full h-72 object-cover"
          />

          <div className="absolute inset-0 bg-black/40 flex items-center">
            <div className="max-w-7xl mx-auto px-6 text-white">
              <h1 className="text-5xl font-bold">
                {college.name}
              </h1>

              <p className="text-xl mt-2">
                📍 {college.location}
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6">

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">

            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-lg font-semibold">
                Fees
              </h3>

              <p className="text-3xl font-bold text-blue-600 mt-2">
                ₹{college.fees.toLocaleString()}
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-lg font-semibold">
                Rating
              </h3>

              <p className="text-3xl font-bold text-green-600 mt-2">
                ⭐ {college.rating}
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-lg font-semibold">
                Placement
              </h3>

              <p className="text-3xl font-bold text-purple-600 mt-2">
                {college.placement}%
              </p>
            </div>

          </div>

          {/* Overview */}
          <div className="bg-white rounded-2xl shadow p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4">
              Overview
            </h2>

            <p className="text-gray-700 leading-7">
              {college.name} is one of the leading
              engineering institutions in India known
              for quality education, research,
              innovation, and strong placement
              opportunities. The institution provides
              modern infrastructure, experienced
              faculty, and industry-oriented learning.
            </p>
          </div>

          {/* Facilities */}
          <div className="bg-white rounded-2xl shadow p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4">
              Facilities
            </h2>

            <ul className="grid md:grid-cols-2 gap-3">
              <li>🏫 Smart Classrooms</li>
              <li>📚 Central Library</li>
              <li>💻 Computer Labs</li>
              <li>🏠 Hostel Facility</li>
              <li>⚽ Sports Complex</li>
              <li>🍴 Cafeteria</li>
              <li>🚌 Transport Facility</li>
              <li>📡 Wi-Fi Campus</li>
            </ul>
          </div>

          {/* Courses */}
          <div className="bg-white rounded-2xl shadow p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4">
              Popular Courses
            </h2>

            <ul className="space-y-2">
              <li>B.Tech Computer Science</li>
              <li>B.Tech Artificial Intelligence</li>
              <li>B.Tech Electronics</li>
              <li>B.Tech Mechanical Engineering</li>
              <li>B.Tech Civil Engineering</li>
            </ul>
          </div>

          {/* Admission */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-bold mb-4">
              Admission Process
            </h2>

            <p className="text-gray-700 leading-7">
              Admissions are generally based on
              national and state-level entrance exams
              such as JEE Main, JEE Advanced, EAMCET,
              or institution-specific entrance tests.
              Candidates must meet eligibility
              criteria and participate in counseling
              processes.
            </p>
          </div>

        </div>
      </div>
    </>
  );
}