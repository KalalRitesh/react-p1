
import { useState } from "react";

const students = [
  {
    id: 1,
    name: "Ritesh Kalal",
    course: "B.Tech CSE",
    university: "Parul University",
    skill: "React",
  },
  {
    id: 2,
    name: "Rahul Sharma",
    course: "B.Tech IT",
    university: "Parul University",
    skill: "Java",
  },
  {
    id: 3,
    name: "Amit Patel",
    course: "B.Tech CSE",
    university: "Parul University",
    skill: "Python",
  },
];

function Profile({ student }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200">

      <h2 className="text-xl font-bold text-blue-700">
        {student.name}
      </h2>

      <p className="text-gray-600 mt-2">
        Course: {student.course}
      </p>

      <p className="text-gray-600">
        University: {student.university}
      </p>

      <p className="text-gray-600">
        Skill: {student.skill}
      </p>

    </div>
  );
}

function App() {
  const [name, setName] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [message, setMessage] = useState("");

  function searchStudent(event) {
    event.preventDefault();

    const foundStudent = students.find(
      (student) =>
        student.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (foundStudent) {
      setSelectedStudent(foundStudent);
      setMessage("");
    } else {
      setSelectedStudent(null);
      setMessage("Student Not Found!");
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-center text-blue-800 mb-8">
        Student Management System
      </h1>

      {/* Student Name List */}

      <div className="max-w-3xl mx-auto bg-white p-5 rounded-xl shadow-md">

        <h2 className="text-xl font-bold mb-4">
          Available Students
        </h2>

        <div className="flex flex-wrap gap-3">

          {students.map((student) => (
            <span
              key={student.id}
              className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg"
            >
              {student.name}
            </span>
          ))}

        </div>

      </div>

      {/* Search Student */}

      <div className="max-w-3xl mx-auto mt-8 text-center">

        <h2 className="text-2xl font-bold mb-4">
          Search Student
        </h2>

        <form
          onSubmit={searchStudent}
          className="flex flex-wrap justify-center gap-3"
        >

          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="border border-gray-300 p-3 rounded-lg"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Submit
          </button>

        </form>

      </div>

      {/* Search Result */}

      <div className="max-w-3xl mx-auto mt-8">

        {selectedStudent && (
          <Profile student={selectedStudent} />
        )}

        {message && (
          <p className="text-center text-red-600 font-bold text-xl">
            {message}
          </p>
        )}

      </div>

    </div>
  );
}

export default App;
