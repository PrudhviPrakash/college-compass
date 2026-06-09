import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../services/supabase";

type Props = {
  college: {
    id: number;
    name: string;
    location: string;
    fees: number;
    rating: number;
    placement: number;
    image: string;
    saved: boolean;
  };
};

export default function CollegeCard({ college }: Props) {
  const [saved, setSaved] = useState(college.saved);

  const handleSave = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login first");
      return;
    }

    const { error } = await supabase
      .from("saved_colleges")
      .insert([
        {
          user_email: user.email,
          college_name: college.name,
          location: college.location,
        },
      ]);

    if (error) {
      alert(error.message);
    } else {
      setSaved(true);
      alert("College Saved!");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <Link
        to={`/college/${college.id}`}
        className="block"
      >
        <img
          src={college.image}
          alt={college.name}
          style={{
            width: "100%",
            height: "60px",
            objectFit: "cover",
          }}
        />

        <div className="p-4">
          <div className="flex justify-between items-start gap-2">
            <h2 className="text-lg font-bold">
              {college.name}
            </h2>

            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-semibold">
              ⭐ {college.rating}
            </span>
          </div>

          <p className="text-gray-600 text-sm mt-2">
            📍 {college.location}
          </p>

          <div className="mt-3 text-sm space-y-1">
            <p>
              <strong>Fees:</strong> ₹
              {college.fees.toLocaleString()}
            </p>

            <p>
              <strong>Placement:</strong>{" "}
              {college.placement}%
            </p>
          </div>
        </div>
      </Link>

      <div className="px-4 pb-4">
        <button
          onClick={handleSave}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-sm"
        >
          {saved
            ? "❤️ Saved"
            : "🤍 Save College"}
        </button>
      </div>
    </div>
  );
}