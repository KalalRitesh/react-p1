
import { useState } from "react";

function Profile(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Course: {props.course}</p>
      <p>University: {props.university}</p>
      <p>Skill: {props.skill}</p>
      <hr />
    </div>
  );
}

function App() {

  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Student Introduction</h1>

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

      <hr />

      <h2>React State Practical</h2>

      <h3>Button Clicked: {count} Times</h3>

      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>

    </div>
  );
}

export default App;
