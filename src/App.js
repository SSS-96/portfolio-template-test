import data from "./data.json";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>{data.name}</h1>
      <h2>{data.title}</h2>
      <p>{data.about}</p>

      <h3>Experience</h3>
      <ul>
        {data.experience.map((exp, i) => (
          <li key={i}>
            {exp.role} at {exp.company} ({exp.duration})
          </li>
        ))}
      </ul>

      <h3>Projects</h3>
      <ul>
        {data.projects.map((proj, i) => (
          <li key={i}>
            <a href={proj.link} target="_blank" rel="noreferrer">
              {proj.name}
            </a>{" "}
            - {proj.description}
          </li>
        ))}
      </ul>

      <h3>Contact</h3>
      <p>Email: {data.contact.email}</p>
      <p>
        <a href={data.contact.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </p>
    </div>
  );
}

export default App;
