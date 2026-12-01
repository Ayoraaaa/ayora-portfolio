// Importing the about section css style 
import "../styles/about.css";

// Importing simple icons from react-icons
import {
  SiReact,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiPython,
  SiTestinglibrary,
  SiGo,
  SiAppium,
  SiFlutter,
  SiHtml5,
  SiCss3,
  
  SiPostman,
  SiGit,
  SiGithub,
} from "react-icons/si";

// Java icon from Font Awesome Package
import { FaJava, FaProjectDiagram, FaVial } from "react-icons/fa";

// Database icon from Lucide pack
import { LuDatabase } from "react-icons/lu";

// VS Code icon from Visual Studio Code package
import { VscVscode } from "react-icons/vsc";

//The tech stack array with name, icon and color for each technology used in the about section
// The color is used for the icon and also for the border and background of the icon container with some transparency
const tech = [
  { name: "React",      icon: <SiReact />,      color: "#61DAFB" },
  { name: "JavaScript", icon: <SiJavascript />,  color: "#F7DF1E" },
  { name: "Node.js",    icon: <SiNodedotjs />,   color: "#68A063" },
  { name: "Express",    icon: <SiExpress />,     color: "#ffffff" },
  { name: "MongoDB",    icon: <SiMongodb />,     color: "#47A248" },
  { name: "Firebase",   icon: <SiFirebase />,    color: "#FFCA28" },
  { name: "Python",     icon: <SiPython />,      color: "#3776AB" },
  { name: "Flutter",    icon: <SiFlutter />,     color: "#54C5F8" },
  { name: "HTML",       icon: <SiHtml5 />,       color: "#E34F26" },
  { name: "CSS",        icon: <SiCss3 />,        color: "#1572B6" },
  { name: "SQL",        icon: <LuDatabase />,    color: "#00758F" },
  { name: "Java",       icon: <FaJava />,        color: "#f89820" },
  { name: "Go (Learning)", icon: <SiGo />,       color: "#00ADD8" },
  { name: "n8n Workflows", icon: <FaProjectDiagram />, color: "#EA4B71" },
  { name: "Git",        icon: <SiGit />,         color: "#F05032" },
  { name: "VS Code",    icon: <VscVscode />,     color: "#007ACC" },
  { name: "GitHub",     icon: <SiGithub />,      color: "#c9d1d9" },
  { name: "API Testing", icon: <FaVial />,        color: "#FF9C9C" },
  { name: "REST Assured", icon: <SiTestinglibrary />, color: "#FECF8C" },
  { name: "Gauge",      icon: <FaVial />,        color: "#E87474" },
  { name: "Appium",     icon: <SiAppium />,      color: "#663399" },
  { name: "Postman",    icon: <SiPostman />,     color: "#FF6C37" },
];

export default function About() {
  return (
    // Main about section
    <section id="about" className="aboutSection">

      {/* The container with 2 columns */}
      <div className="aboutContainer">

        {/* Left column about me */}
        <div className="aboutLeft">
          <span className="aboutTag">ABOUT</span>

          <h2 className="aboutTitle">
            Who I Am
            <span className="headingUnderline"></span>
          </h2>

          <p className="aboutPara">
            I am an aspiring Software Engineer and Computer Science undergraduate who enjoys
            building structured, user-focused applications. I am actively strengthening my
            full-stack development, problem-solving, and software engineering skills through
            practical projects.
          </p>

          <p className="aboutPara">
            Currently, I am an SDET Intern at PickMe Sri Lanka, where I gain industry experience
            with web, mobile-app, and API automation, as well as workflow automation. I also build
            full-stack projects with React, Node.js, Express, MongoDB, Firebase, and Flutter.
          </p>
        </div>

        {/* Right column technical skills */}
        <div className="aboutRight">
          <div className="skillsCard">
            <h3>Technical Skills</h3>

            {/* The grid of technologies with icons and names */}
            <div className="techGrid">
              {tech.map((t) => (
                <div className="techItem" key={t.name}>
                  <div className="techIcon" style={{ color: t.color, borderColor: `${t.color}40`, background: `${t.color}18` }}>
                    {t.icon}
                  </div>
                  <div className="techName">{t.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
