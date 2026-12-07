import { HashRouter, Link, Route, Routes } from "react-router-dom";
import { Blog } from "./Pages/Blog/Blog";
import { BlogDetail } from "./Pages/Blog/BlogDetail";
import { Projects } from "./Pages/Projects/Projects";
import portrait from "./assets/profile.webp";

const github = "https://github.com/khanhhado1208";
const linkedin = "https://www.linkedin.com/in/hakhanhdo/";
const email = "mailto:khanhhado1208@gmail.com";

function Home() {
  return (
    <main className="portfolio-main">
      <section className="intro" aria-labelledby="name">
        <aside className="profile" aria-label="Profile and contact">
          <img src={portrait} width="400" height="400" alt="Ha Do" />
          <p className="affiliation">University of Technology Nuremberg<br />Nürnberg, Germany</p>
          <div className="profile-links">
            <a href={email}>Email</a>
            <a href={github}>GitHub</a>
            <a href={linkedin}>LinkedIn</a>
          </div>
        </aside>
        <div className="bio">
          <h1 id="name">Ha Do</h1>
          <p className="specialty">MSc student in Artificial Intelligence and Robotics</p>
          <h2>About</h2>
          <p>I study Artificial Intelligence and Robotics at the University of Technology Nuremberg. My MSc thesis research at the University of Turku explores how multiple UAVs can build a shared semantic map and coordinate a river survey in simulation.</p>
          <p>My interests include robotic perception, semantic mapping, and autonomous navigation. My projects include simulation studies and vision-based navigation on a physical indoor drone course.</p>
        </div>
      </section>
      <SelectedWork />
      <section className="experience" aria-labelledby="experience-title">
        <h2 id="experience-title">Engineering experience</h2>
        <p><strong>Konecranes</strong> · Embedded software development and testing for industrial controls, plus an ESP32 integration project.</p>
        <p><strong>Aion Power</strong> · LabVIEW development support, testing, and technical documentation.</p>
      </section>
    </main>
  );
}

function SelectedWork() {
  return (
    <section className="selected-work" aria-labelledby="work-title">
      <h2 id="work-title">Selected projects</h2>
      <div className="work-grid">
        <article className="work-card">
          <p className="eyebrow">MSc thesis research · Simulation</p>
          <h3>Multi-UAV Semantic River Survey</h3>
          <p>Three simulated UAVs use camera observations to build a shared semantic map and coordinate a river survey. The research examines how map-based stopping criteria behave when parts of the survey area are disconnected.</p>
          <p className="stack">Python · Camera geometry · Semantic mapping</p>
        </article>
        <article className="work-card">
          <p className="eyebrow">Robotics project · Indoor hardware</p>
          <h3>Tello Gate Navigation</h3>
          <p>A DJI/Ryze Tello uses YOLO detections, PID alignment, and a ROS 2 state machine to navigate an indoor gate course.</p>
          <p className="stack">ROS 2 · YOLO · PID control</p>
          <a href={github + "/Tello-yolo-gate-navigation"}>Code and flight demo ↗</a>
        </article>
        <article className="work-card">
          <p className="eyebrow">Computer vision</p>
          <h3>Custom Object Detection</h3>
          <p>Fine-tuned a Faster R-CNN detector in TensorFlow 2 on a labeled image dataset.</p>
          <p className="stack">TensorFlow 2 · Faster R-CNN · Transfer learning</p>
          <a href={github + "/Cat-Detection-with-TensorFlow-Object-Detection-API"}>Project repository ↗</a>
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
        <Route path="/projects" element={<Projects />} />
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
