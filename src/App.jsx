import { HashRouter, Link, Route, Routes } from "react-router-dom";
import { Blog } from "./Pages/Blog/Blog";
import { BlogDetail } from "./Pages/Blog/BlogDetail";

import portrait from "./assets/profile.webp";
import esp32Interfaces from "./assets/esp32-interfaces.svg";

const github = "https://github.com/khanhhado1208";
const surveyRepo = github + "/multi-uav-frontier-river-survey";
const surveyDemo = "https://raw.githubusercontent.com/khanhhado1208/multi-uav-frontier-river-survey/3a0729a12c37847c4245d42d8d67219a2eb65f30/docs/media/survey_demo_5x.gif";
const linkedin = "https://www.linkedin.com/in/hakhanhdo/";
const email = "mailto:khanhhado1208@gmail.com";

const education = [
  ["University of Technology Nuremberg", "MSc · Artificial Intelligence and Robotics", "Oct 2026 – present", "Nürnberg, Germany"],
  ["University of Turku", "Master’s studies · Robotics and Autonomous Systems", "Aug 2024 – present", "Turku, Finland · MSc thesis research on multi-UAV semantic survey · Expected graduation March 2027"],
  ["Metropolia University of Applied Sciences", "BEng · Smart IoT Systems", "Aug 2021 – Jun 2024", "Finland · Bachelor’s thesis on LabVIEW-based virtual prototyping of a robotic arm"],
];

const experience = [
  ["Aion Power", "Software Trainee", "Nov 2023 – Feb 2024", "Tuusula, Finland · LabVIEW development support, software testing, and documentation"],
  ["Konecranes", "Industry Project Course", "Sep 2023 – Dec 2023", "Hyvinkää, Finland · ESP32 industrial automation prototype using UART and Wi-Fi"],
  ["Konecranes", "Software Design Trainee", "May 2023 – Aug 2023", "Hyvinkää, Finland · Embedded software development and testing for industrial controls"],
];

function renderCareerSection(title, entries) {
  return (
    <section className="career-section" aria-label={title}>
      <h2>{title}</h2>
      <ol className="career-list">
        {entries.map(([organization, role, period, detail]) => (
          <li key={role}>
            <p className="eyebrow">{period}</p>
            <h3>{organization}</h3>
            <p className="role">{role}</p>
            <p className="detail">{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Home() {
  return (
    <main className="portfolio-main">
      <div className="academic-layout">
        <aside className="profile" aria-label="Profile and contact">
          <img src={portrait} width="400" height="400" alt="Ha Do" />
          <p className="affiliation">University of Technology Nuremberg<br />Nürnberg, Germany</p>
          <div className="profile-links">
            <a href={email}>Email</a>
            <a href={github}>GitHub</a>
            <a href={linkedin}>LinkedIn</a>
          </div>
        </aside>
        <div className="academic-content">
          <section className="bio" aria-labelledby="name">
            <h1 id="name">Ha Do</h1>
            <p className="specialty">MSc student in Artificial Intelligence and Robotics</p>
            <h2>About</h2>
            <p>I study AI and robotics in Nuremberg and am completing my MSc thesis at the University of Turku. I’m looking for working student or research internship roles in Germany or Finland.</p>
            <p>I’m interested in robotic perception, semantic mapping, and autonomous navigation, from simulation studies to vision-based control on a physical indoor drone course.</p>
          </section>
          {renderCareerSection("Education", education)}
          {renderCareerSection("Experience", experience)}
          <SelectedWork />
        </div>
      </div>
    </main>
  );
}

function SelectedWork() {
  return (
    <section className="selected-work" aria-labelledby="work-title">
      <h2 id="work-title">Selected projects</h2>
      <div className="work-grid">
        <article className="work-card work-card-featured">
          <p className="eyebrow">MSc thesis research · University of Turku</p>
          <h3>Multi-UAV Semantic River Survey with Frontier-Based Exploration</h3>
          <p>When can three UAVs stop surveying a river? I reproduced 1,064 offline missions and studied a separate set of live simulations. On Oulankajoki, all 20 confirmatory runs with ideal labels declared completion while parts of the river remained unseen.</p>
          <figure className="project-figure">
            <a href={surveyRepo + "#watch-a-survey"} aria-label="Watch the Ounasjoki simulation and inspect the mission dashboard">
              <img src={surveyDemo} width="760" height="397" loading="lazy"
                alt="Three simulated UAVs surveying Ounasjoki alongside RGB views and their shared semantic map"
              />
            </a>
            <figcaption>Ounasjoki in Unreal Engine at 5× speed. This demonstration on a training river is separate from the scored missions.</figcaption>
          </figure>
          <p className="stack">Python · SegFormer · RGB-D mapping · A* routing · Project AirSim</p>
          <a href={surveyRepo}>Research code and results ↗</a>
        </article>
        <article className="work-card work-card-featured">
          <p className="eyebrow">Robotics project · Indoor hardware</p>
          <h3>Tello Gate Navigation</h3>
          <p>A DJI/Ryze Tello uses YOLO detections, PID yaw and altitude alignment, and a ROS 2 state machine to navigate an indoor gate course.</p>
          <figure className="project-figure">
            <img className="project-image"
              src="https://raw.githubusercontent.com/khanhhado1208/Tello-yolo-gate-navigation/main/docs/images/yolo_detection_demo.jpeg"
              alt="YOLO detecting gates on the indoor Tello flight course"
              loading="lazy"
            />
            <figcaption>Gate detections from the camera stream on the physical indoor course.</figcaption>
          </figure>
          <p className="stack">ROS 2 · YOLO · PID control</p>
          <div className="project-links">
            <a className="flight-link" href={github + "/Tello-yolo-gate-navigation/blob/main/media/tello_gate_navigation_demo.mp4"}>Watch the flight demo ↗</a>
            <a href={github + "/Tello-yolo-gate-navigation"}>View source code ↗</a>
          </div>
        </article>
        <article className="work-card">
          <p className="eyebrow">Computer vision</p>
          <h3>Custom Object Detection</h3>
          <figure className="project-figure compact-figure">
            <img src="https://github.com/user-attachments/assets/36fca0c8-13c8-428f-8f8b-485214d0ccc1"
              width="556" height="555" loading="lazy"
              alt="Example Faster R-CNN prediction showing a bounding box around a cat"
            />
            <figcaption>One inference example. The score is the detector’s confidence for that prediction.</figcaption>
          </figure>
          <p>Fine-tuned a Faster R-CNN detector in TensorFlow 2 on a labeled image dataset.</p>
          <p className="stack">TensorFlow 2 · Faster R-CNN · Transfer learning</p>
          <a href={github + "/Cat-Detection-with-TensorFlow-Object-Detection-API"}>Project repository ↗</a>
        </article>
        <article className="work-card">
          <p className="eyebrow">Embedded systems</p>
          <h3>ESP32 UART and WebSocket Integration</h3>
          <figure className="project-figure compact-figure">
            <img src={esp32Interfaces} width="640" height="400" loading="lazy"
              alt="The browser communicates with an ESP32 web server over WebSocket. Two ESP32 boards communicate over UART."
            />
            <figcaption>Architecture diagram based on the project’s browser interface and UART firmware.</figcaption>
          </figure>
          <p>An embedded systems project connecting ESP32 hardware and a JavaScript interface for data retrieval and remote control.</p>
          <p className="stack">ESP-IDF · Embedded C · UART · WebSocket</p>
          <a href={github + "/UART-and-WebSocket-Connectivity-using-ESP32-in-Embedded-C-and-JavaScript"}>Project repository ↗</a>
        </article>
      </div>
    </section>
  );
}

function App() {
  return (
    <HashRouter>
      <header className="site-bar">
        <Link className="identity" to="/">Ha Do</Link>
        <nav aria-label="Main navigation">
          <Link to="/research">Projects</Link>
          <Link to="/blog">Writing</Link>
          <a href={github}>GitHub</a>
          <a href={email}>Contact</a>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/research" element={<main className="portfolio-main project-page"><SelectedWork /></main>} />
        <Route path="/projects" element={<main className="portfolio-main project-page"><SelectedWork /></main>} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/contact" element={<main className="portfolio-main project-page"><h1>Contact</h1><a href={email}>Email Ha Do</a></main>} />
        <Route path="*" element={<main className="portfolio-main project-page"><h1>Page not found</h1><Link to="/">Return home</Link></main>} />
      </Routes>
      <footer className="site-end">
        <span>Ha Do · Nürnberg, Germany</span>
        <a href={linkedin}>LinkedIn</a>
        <a href={github}>GitHub</a>
      </footer>
    </HashRouter>
  );
}

export default App;
