export default function Results() {
  const results = [
    { id: 1, name: "Alice", course: "DBMS", grade: "A" },
    { id: 2, name: "Bob", course: "Operating Systems", grade: "B+" },
    { id: 3, name: "Charlie", course: "Networks", grade: "A-" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-blue-800">Student Results</h1>
      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-blue-100">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Course</th>
            <th className="border p-2">Grade</th>
          </tr>
        </thead>
        <tbody>
          {results.map((res) => (
            <tr key={res.id} className="hover:bg-gray-50">
              <td className="border p-2">{res.id}</td>
              <td className="border p-2">{res.name}</td>
              <td className="border p-2">{res.course}</td>
              <td className="border p-2 font-semibold">{res.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
