import { colleges } from "../data/colleges";
import { supabase } from "../services/supabase";

export default function Compare() {
  const selected = colleges.slice(0, 3);

  const saveComparison = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login first");
      return;
    }

    const comparisonData = JSON.stringify(
      selected.map((college) => ({
        id: college.id,
        name: college.name,
      }))
    );

    const { error } = await supabase
      .from("saved_comparisons")
      .insert([
        {
          user_email: user.email,
          comparison_data: comparisonData,
        },
      ]);

    if (error) {
      alert(error.message);
    } else {
      alert("Comparison Saved!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">
            Compare Colleges
          </h1>

          <button
            onClick={saveComparison}
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
          >
            💾 Save Comparison
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-4 text-left">
                  Feature
                </th>

                {selected.map((college) => (
                  <th
                    key={college.id}
                    className="p-4 text-left"
                  >
                    {college.name}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>

              <tr className="border-b">
                <td className="p-4 font-semibold">
                  Location
                </td>

                {selected.map((college) => (
                  <td
                    key={college.id}
                    className="p-4"
                  >
                    {college.location}
                  </td>
                ))}
              </tr>

              <tr className="border-b">
                <td className="p-4 font-semibold">
                  Fees
                </td>

                {selected.map((college) => (
                  <td
                    key={college.id}
                    className="p-4"
                  >
                    ₹
                    {college.fees.toLocaleString()}
                  </td>
                ))}
              </tr>

              <tr className="border-b">
                <td className="p-4 font-semibold">
                  Rating
                </td>

                {selected.map((college) => (
                  <td
                    key={college.id}
                    className="p-4"
                  >
                    ⭐ {college.rating}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-semibold">
                  Placement
                </td>

                {selected.map((college) => (
                  <td
                    key={college.id}
                    className="p-4"
                  >
                    {college.placement}%
                  </td>
                ))}
              </tr>

            </tbody>
          </table>

        </div>

      </div>
    </div>
  );
}