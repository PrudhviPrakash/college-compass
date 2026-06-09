import { useState } from "react";

export default function Predictor() {
  const [exam, setExam] = useState("JEE Main");
  const [rank, setRank] = useState("");

  const colleges = [
    {
      name: "IIT Hyderabad",
      exam: "JEE Main",
      cutoff: 2000,
      fees: 240000,
      rating: 4.8,
      placement: 92,
    },
    {
      name: "NIT Warangal",
      exam: "JEE Main",
      cutoff: 10000,
      fees: 180000,
      rating: 4.6,
      placement: 89,
    },
    {
      name: "JNTUH",
      exam: "EAMCET",
      cutoff: 15000,
      fees: 90000,
      rating: 4.2,
      placement: 80,
    },
  ];

  const result = colleges.filter(
    (college) =>
      college.exam === exam &&
      Number(rank) <= college.cutoff
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          College Predictor
        </h1>

        <div className="bg-white rounded-2xl shadow p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-4">

            <select
              value={exam}
              onChange={(e) =>
                setExam(e.target.value)
              }
              className="border p-3 rounded-lg"
            >
              <option>JEE Main</option>
              <option>EAMCET</option>
            </select>

            <input
              type="number"
              placeholder="Enter Rank"
              value={rank}
              onChange={(e) =>
                setRank(e.target.value)
              }
              className="border p-3 rounded-lg"
            />

          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4">
          Recommended Colleges
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {result.map((college) => (
            <div
              key={college.name}
              className="bg-white rounded-2xl shadow p-6"
            >
              <h3 className="text-xl font-bold mb-3">
                {college.name}
              </h3>

              <p>
                <strong>Fees:</strong> ₹
                {college.fees.toLocaleString()}
              </p>

              <p>
                <strong>Rating:</strong> ⭐{" "}
                {college.rating}
              </p>

              <p>
                <strong>Placement:</strong>{" "}
                {college.placement}%
              </p>

              <p>
                <strong>Expected Cutoff:</strong>{" "}
                {college.cutoff}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}