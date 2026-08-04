import "./App.css";
import ProfileCard from "./components/ProfileCard";

function App() {
  return (
    <div className="app">
      <h1>Meet Our Team</h1>

      <div className="card-container">
        <ProfileCard
          image="/person1.jfif"
          name="Sarah Johnson"
          title="Frontend Developer"
          bio="Passionate about building responsive and user-friendly web applications."
        />

        <ProfileCard
          image="/person2.jfif"
          name="Michael Smith"
          title="Backend Developer"
          bio="Specializes in APIs, databases, and cloud technologies."
        />
      </div>
    </div>
  );
}

export default App;

