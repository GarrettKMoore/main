
import './App.css'
import FunctionsAndModels from './FunctionsAndModels'

// Our first collection of mathematics projects.
const projects = [
  {
    number: '01',
    category: 'Differential and Integral Calculus',
    title: 'Functions and Models',
    description:
      'Exploring the basic ideas of functions and their use as models of real-world phenomena.',
    link: `${import.meta.env.BASE_URL}?page=functions-and-models`,
  },
]

function App() {

  const currentPage = new URLSearchParams(
    window.location.search
  ).get('page')

  if (currentPage === 'functions-and-models') {
    return <FunctionsAndModels />
  }

  return (
    <div className="site-shell">

      <header className="navbar">
        {/* <a href="/" className="logo">
          Garrett Moore
        </a> */}

        <nav>
          <a href={import.meta.env.BASE_URL}>Home</a>
          <a href="#about">About</a>
          <a href="#projects">Work</a>
          <a href={`${import.meta.env.BASE_URL}main2.pdf`} target="_blank" rel="noopener noreferrer">
            CV
          </a>
        </nav>
      </header>

      <main>

        <section className="hero">
          {/* <p className="eyebrow">
            ABOUT
          </p> */}

          <h1>
            Garrett Moore
          </h1>
          <h2>
            Applied Mathematics Graduate Student
          </h2>

          <p className="hero-description">
            At Virginia Commonwealth University, I explore the breadth of mathematics and its applications across disciplines, particularly the connections between mathematical theory, scientific inquiry, and the wider world.          
          </p>

          <a href="#about" className="explore-link">
            More about me →
          </a>
          <a href="#projects">
            My work →
          </a>
        </section>
          

        <section id="about" className="introduction">
          <h2>About</h2>
          <h3>Background, perspective, and purpose</h3>

          <p>
            Before graduate school, I studied applied mathematics and computer science at VCU. I'm now deepening my mathematical foundations and plan to pursue a PhD in applied mathematics.

            Here I share my research, writing, and independent explorations.          
          </p>
        </section>

        <section id="projects" className="projects">
          <div className="section-heading">
            <div>
              <h2>Work</h2>
              <h3> Research, writing, and independent explorations</h3>
            </div>

            <p className="project-count">
              01 PROJECT
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article
                className="project-card"
                key={project.number}
              >
                <div className="card-top">
                  <span>{project.number}</span>
                  <span>{project.category}</span>
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <a href={project.link}>
                  Read exploration →
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <p>GARRETT MOORE</p>
        <p>garrettkmoore@gmail.com</p>
      </footer>

    </div>
  )
}

export default App
