
import { useState } from "react";

function Profile(props) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200">
      <h2 className="text-xl font-bold text-blue-700">
        {props.name}
      </h2>

      <p className="text-gray-600 mt-2">Course: {props.course}</p>
      <p className="text-gray-600">University: {props.university}</p>
      <p className="text-gray-600">Skill: {props.skill}</p>
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-center text-blue-800 mb-8">
        Student Introduction
      </h1>

      <div className="grid gap-5 max-w-3xl mx-auto">

        <Profile
          name="Ritesh Kalal"
          course="B.Tech CSE"
          university="Parul University"
          skill="React"
        />

        <Profile
          name="Rahul Sharma"
          course="B.Tech IT"
          university="Parul University"
          skill="Java"
        />

        <Profile
          name="Amit Patel"
          course="B.Tech CSE"
          university="Parul University"
          skill="Python"
        />

      </div>

      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold mb-4">
          React State Practical
        </h2>

        <p className="text-lg mb-4">
          Button Clicked: {count} Times
        </p>

        <button
          onClick={() => setCount(count + 1)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 mr-3"
        >
          Click Me
        </button>

        <button
          onClick={() => setCount(0)}
          className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
        >
          Reset
        </button>
      </div>

    </div>
  );
}

export default App;
