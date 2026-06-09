import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";
import PlacementChart from "../components/PlacementChart";

type SavedCollege = {
  id: number;
  college_name: string;
  location: string;
};

type SavedComparison = {
  id: number;
  comparison_data: string;
};

export default function Dashboard() {
  const navigate = useNavigate();

  const [colleges, setColleges] = useState<
    SavedCollege[]
  >([]);

  const [comparisons, setComparisons] = useState<
    SavedComparison[]
  >([]);

  useEffect(() => {
    loadSavedColleges();
    loadSavedComparisons();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  const loadSavedColleges = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("saved_colleges")
      .select("*")
      .eq("user_email", user.email);

    setColleges(data || []);
  };

  const loadSavedComparisons = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("saved_comparisons")
      .select("*")
      .eq("user_email", user.email);

    setComparisons(data || []);
  };

  const deleteCollege = async (id: number) => {
    await supabase
      .from("saved_colleges")
      .delete()
      .eq("id", id);

    loadSavedColleges();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">
            Dashboard
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-lg font-semibold">
              Saved Colleges
            </h3>

            <p className="text-4xl font-bold text-blue-600 mt-2">
              {colleges.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-lg font-semibold">
              Saved Comparisons
            </h3>

            <p className="text-4xl font-bold text-green-600 mt-2">
              {comparisons.length}
            </p>
          </div>
        </div>

        {/* Placement Chart */}
        <div className="mb-8">
          <PlacementChart />
        </div>

        {/* Saved Colleges */}
        <div className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">
            Saved Colleges
          </h2>

          {colleges.length === 0 ? (
            <p>No colleges saved yet.</p>
          ) : (
            colleges.map((college) => (
              <div
                key={college.id}
                className="border rounded-xl p-4 mb-4 flex justify-between items-center"
              >
                <div>
                  <h3 className="font-bold">
                    {college.college_name}
                  </h3>

                  <p className="text-gray-600">
                    {college.location}
                  </p>
                </div>

                <button
                  onClick={() =>
                    deleteCollege(college.id)
                  }
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* Saved Comparisons */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-2xl font-bold mb-4">
            Saved Comparisons
          </h2>

          {comparisons.length === 0 ? (
            <p>No comparisons saved yet.</p>
          ) : (
            comparisons.map((comparison) => (
              <div
                key={comparison.id}
                className="border rounded-xl p-4 mb-4"
              >
                <pre className="whitespace-pre-wrap">
                  {comparison.comparison_data}
                </pre>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}