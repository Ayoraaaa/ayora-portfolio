import { FaCode, FaFlask, FaLink } from "react-icons/fa";
import "../styles/experience.css";

const responsibilities = [
  "Build and maintain automated REST API test scenarios using Java, REST Assured, and Gauge.",
  "Design positive, negative, and validation test cases to help ensure reliable API behaviour.",
  "Create reusable test steps and utilities that keep the automation suite clear and maintainable.",
  "Work with developers and QA engineers to investigate defects and support quality releases.",
];

const tools = [
  { name: "Java", icon: <FaCode /> },
  { name: "REST APIs", icon: <FaLink /> },
  { name: "REST Assured", icon: <FaFlask /> },
  { name: "Gauge", icon: <FaFlask /> },
  { name: "Test Automation", icon: <FaCode /> },
];

export default function Experience() {
  return (
    <section id="experience" className="experienceSection">
      <div className="experienceContainer">
        <header className="experienceHeader">
          <span className="experienceTag">EXPERIENCE</span>
          <h2 className="experienceTitle">
            Professional Journey
            <span className="experienceUnderline" />
          </h2>
          <p className="experienceSubtitle">
            Building practical software quality and API automation experience.
          </p>
        </header>

        <article className="experienceCard">
          <div className="experienceCardTop">
            <div>
              <p className="experienceCompany">PICKME</p>
              <h3>Software Development Engineer in Test Intern</h3>
            </div>
            <span className="experienceDate">Present</span>
          </div>

          <p className="experienceSummary">
            Contributing to API quality assurance by developing and improving automated tests within PickMe&apos;s engineering environment.
          </p>

          <div className="experienceDetails">
            <div>
              <h4>What I&apos;m working on</h4>
              <ul className="experienceList">
                {responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </div>

            <div className="experienceTools">
              <h4>Tools &amp; skills</h4>
              <div className="toolList">
                {tools.map((tool) => (
                  <span className="toolPill" key={tool.name}>
                    {tool.icon}
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
