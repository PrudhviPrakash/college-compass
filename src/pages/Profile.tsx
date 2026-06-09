import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../services/supabase";

export default function Profile() {
  const [email, setEmail] = useState("");
  const [savedCount, setSavedCount] = useState(0);
  const [comparisonCount, setComparisonCount] =
    useState(0);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    setEmail(user.email || "");

    const { data: colleges } = await supabase
      .from("saved_colleges")
      .select("*")
      .eq("user_email", user.email);

    setSavedCount(colleges?.length || 0);

    const { data: comparisons } = await supabase
      .from("saved_comparisons")
      .select("*")
      .eq("user_email", user.email);

    setComparisonCount(
      comparisons?.length || 0
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center">
            <div className="w-24 h-24 rounded-full bg-blue-600 text-white text-3xl font-bold flex items-center justify-center mx-auto mb-4">
              {email.charAt(0).toUpperCase()}
            </div>

            <h1 className="text-3xl font-bold">
              My Profile
            </h1>

            <p className="text-gray-600 mt-2">
              {email}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-lg font-semibold">
                Saved Colleges
              </h3>

              <p className="text-3xl font-bold text-blue-600 mt-2">
                {savedCount}
              </p>
            </div>

            <div className="bg-green-50 p-6 rounded-xl">
              <h3 className="text-lg font-semibold">
                Saved Comparisons
              </h3>

              <p className="text-3xl font-bold text-green-600 mt-2">
                {comparisonCount}
              </p>
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <Link
              to="/dashboard"
              className="bg-blue-600 text-white px-5 py-3 rounded-lg"
            >
              Dashboard
            </Link>

            <Link
              to="/"
              className="bg-gray-700 text-white px-5 py-3 rounded-lg"
            >
              Browse Colleges
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}