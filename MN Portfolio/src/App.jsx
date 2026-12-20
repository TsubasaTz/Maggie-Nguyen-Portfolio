import { useEffect, useState } from 'react'
import BranchedMenu from './BranchedMenu'
import CircularGallery from './CircularGallery'
import CurvedLoop from './CurvedLoop'
import HoloMosaic from './HoloMosaic'
import aboutPhoto from './assets/🌸 Cherry Blossoms.jpg'
import './App.css'

const menuItems = [
  {
    label: 'Portfolio',
    children: [
      { value: 'about', label: 'About' },
      { value: 'projects', label: 'Projects' },
      { value: 'experience', label: 'Work Experience' },
      { value: 'contact', label: 'Contact' },
    ],
  },
]

const workExperiences = [
  {
    category: 'WORK EXPERIENCE',
    role: 'Intern',
    company: 'SimInsights Inc',
    period: 'Remote | May 2025 - August 2025',
    responsibilities: [
      'Developed and tested AI-integrated VR/AR simulations using company\'s training tools.',
      'Produced promotional graphics and videos for marketing.',
      'Collaborated with interns, attended standup, and contributed across projects.',
    ],
  },
  {
    category: 'WORK EXPERIENCE',
    role: 'Intern, 3D Asset Lead',
    company: 'Caltech Trailblazers VR Project',
    period: 'February 2026 – December 2026',
    responsibilities: [
      'Led a four-member 3D modeling team, delegated tasks, and assisted project managers in overseeing 3D asset development.',
      'Created realistic 3D assets in Blender for a 1:1 virtual replica of Caltech’s Kavli Nanoscience Institute Laboratory, supporting semiconductor workforce training.',
      'Developed interactive VR environments using Unity and SimInsights’ HyperSkill, guided team members through simulation workflows and storyboarding, and participated in weekly standups.',
    ],
  },
  {
    category: 'WORKFORCE PREPARATION',
    role: 'Project Manager, Primary Reviewer',
    company: 'NASA L’SPACE Proposal Writing and Evaluation Experience Academy',
    period: 'Remote | May 2025 - August 2025',
    responsibilities: [
      'Managed a 12-member team overseeing scheduling, task distribution, and documentation.',
      'Co-authored a technical proposal for NASA Marshall Space Flight Center by researching state-of-the-art technology to develop a solution addressing NASA pain points.',
      'Engaged in weekly lectures and discussion with NASA scientists, engineers, and managers.',
    ],
  },
  {
    category: 'WORKFORCE PREPARATION',
    role: 'Program Analyst',
    company: 'NASA L’SPACE Mission Concept Academy',
    period: 'Remote | January 2026 - May 2026',
    responsibilities: [
      'Collaborated with science and engineering teams on mission planning and programmatics.',
      'Developed schedules, milestone timelines, and Gantt charts supporting mission development activities.',
      'Researched NASA missions and participated in technical review and feedback discussions.',
    ],
  },
  {
    category: 'EXTRACURRICULAR',
    role: 'Officer, Media Director',
    company: 'Corsair AI Club',
    period: 'Santa Monica College | August 2024 - December 2025',
    responsibilities: [
      'Developed a Python based AI grade predictor utilizing Santa Monica College datasets.',
      'Created and managed social media graphics and edited workshop videos.',
      'Attended weekly meetings to discuss AI projects and news.',
    ],
  },
]

function App() {
  const [experienceIndex, setExperienceIndex] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const sections = document.querySelectorAll('.portfolio-content > section')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const viewportHeight = entry.rootBounds?.height ?? window.innerHeight
          const maxVisibleHeight = Math.min(entry.boundingClientRect.height, viewportHeight)
          const visibility = maxVisibleHeight
            ? Math.min(1, entry.intersectionRect.height / maxVisibleHeight)
            : 0

          entry.target.style.setProperty('--section-opacity', visibility.toFixed(3))
        })
      },
      { threshold: Array.from({ length: 21 }, (_, index) => index / 20) },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const navigate = (value) => {
    window.location.hash = value
    setMobileMenuOpen(false)
  }

  const showNextExperience = () => {
    setExperienceIndex((current) => (current + 1) % workExperiences.length)
  }

  const openProject = (item) => {
    window.open(item.href, '_blank', 'noopener,noreferrer')
  }

  const currentExperience = workExperiences[experienceIndex]

  return (
    <div className="portfolio-layout">
      <aside
        className="portfolio-sidebar"
        data-mobile-menu-open={mobileMenuOpen ? '' : undefined}
      >
        <a className="portfolio-brand portfolio-brand--desktop" href="#home" aria-label="Maggie Nguyen home">
          MN
        </a>
        <button
          className="portfolio-brand portfolio-brand--mobile"
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          MN
        </button>
        <BranchedMenu
          items={menuItems}
          defaultOpen={[0]}
          defaultActive="about"
          onSelect={navigate}
          color="#f5f5f5"
          accentColor="#f5f5f5"
          lineColor="#3f3f46"
          width={240}
          rowHeight={36}
          indent={40}
          trunk={14}
          radius={10}
          lineWidth={1.5}
          fontSize={14}
          drawDuration={400}
          foldDuration={300}
          className="portfolio-mobile-menu"
        />
      </aside>

      <main className="portfolio-content">
        <section id="home" className="portfolio-hero" aria-label="Home">
          <HoloMosaic
            color="#120f17"
            metalColor="#e8ebf1"
            spectrum="full"
            tileSize={1}
            gap={0.08}
            scatter={0.3}
            tilt={0.35}
            saturation={0.1}
            intensity={1.25}
            ripple={0.6}
            glitter={0.85}
            sheen={0.8}
            grain={0.08}
            speed={0.5}
            intro
            mouseInteraction
            flipOnClick
            roundness={0.15}
            bevel={0.35}
            rotation={0}
            swirl={1}
            bands={1.3}
            softness={0.5}
            variation={0}
            filter="none"
            filterSize={1}
            fade={0}
            opacity={1}
            mouseStrength={1}
            mouseRadius={0.25}
            lightMode={false}
          />
          <div className="portfolio-hero__title">
            <h1>MAGGIE NGUYEN</h1>
            <p>PORTFOLIO</p>
          </div>
        </section>

        <section id="about" className="portfolio-section portfolio-section--about">
          <h1>About</h1>
          <div className="about-intro">
            <img className="about-photo" src={aboutPhoto} alt="Cherry blossoms" />
            <div className="about-copy">
              <h2>A little about me</h2>
              <p>
                Hello! My name is Maggie and I'm currently a third year at California State University, Los Angeles 
                majoring in Computer Science!
              </p>
              <p>
                My interests include robotics, web development, and software engineering. I enjoy taking on new creative challenges and making them into reality.
                Through my courses and personal projects, I continue to develop my skills in programming, problem-solving, and collaboration. 

                In my free time, you can find me working on graphic design commissions for Roblox developers and creators. You can find my creative portfolio here:
                <a href="https://tsubasa3968.wixsite.com/maggie-h-nguyen" target="_blank" rel="noreferrer" style={{ color: "#FFFFFF" }}> Creative Portfolio | MHN</a>.
              </p>
            </div>
          </div>
          <div className="about-marquee">
            <CurvedLoop
              marqueeText="MAGGIE ✦ HOANG✦ NGUYEN ✦ "
              shape="arc"
              speed={2}
              curveAmount={400}
              direction="left"
              fontSize={64}
              fontWeight={700}
              letterSpacing={0}
              separator=""
              outline={false}
              scrollBoost={0}
              edgeFade={0}
              interactive
              pauseOnHover={false}
              separatorColor={null}
              color="#f5f5f5"
            />
          </div>
        </section>
        <section id="projects" className="portfolio-section portfolio-section--projects">
          <h1>Projects</h1>
          <div className="projects-gallery">
            <CircularGallery
              bend={3}
              textColor="#ffffff"
              borderRadius={0.05}
              scrollEase={0.05}
              openOnClick={false}
              onItemClick={openProject}
              aria-label="Featured projects"
            />
          </div>
        </section>
        <section id="experience" className="portfolio-section portfolio-section--experience">
          <h1>Work Experience</h1>
          <button
            className="experience-card"
            type="button"
            onClick={showNextExperience}
            aria-label={`Showing ${currentExperience.role} at ${currentExperience.company}. Click to show the next work experience.`}
          >
            <span className="experience-card__topline">
              <span>
                Experience {experienceIndex + 1} of {workExperiences.length}
              </span>
              <span>Click to view next →</span>
            </span>
            <span className="experience-card__content" aria-live="polite">
              <span className="experience-card__category">{currentExperience.category}</span>
              <span className="experience-card__role">{currentExperience.role}</span>
              <span className="experience-card__company">{currentExperience.company}</span>
              <span className="experience-card__period">{currentExperience.period}</span>
              <span className="experience-card__responsibilities">
                {currentExperience.responsibilities.map((responsibility) => (
                  <span key={responsibility}>{responsibility}</span>
                ))}
              </span>
            </span>
          </button>
          <div className="experience-details">
            <div className="experience-details__section">
              <strong>EDUCATION</strong>
              <p>
                California State University, Los Angeles
              </p>
              <p>
                Bachelor of Science in Computer Science | Current
              </p>
            </div>
            <div className="experience-details__section">
              <strong>SKILLS</strong>
              <p>
                Java, Python, Arduino, LaTeX, HTML, CSS, JavaScript, NX CAD,
                Project Management, Leadership, Team Collaboration, Time Management,
                Critical Thinking
              </p>
            </div>
            <div className="experience-details__section">
              <strong>CERTIFICATIONS</strong>
              <p>NX Design Associate - Siemens, issued September 13, 2026</p>
            </div>
          </div>
        </section>
        <section id="contact" className="portfolio-section portfolio-section--contact">
          <h1>Contact</h1>
          <div className="contact-links">
            <p className="contact-links__intro">
              Get in touch! I'm always open to discussing new opportunities, collaborations, or having a chat.
            </p>
            <div className="contact-link contact-link--static">
              <span className="contact-link__label">Email</span>
              <span className="contact-link__value">maggie.hoang.nguyen@gmail.com</span>
            </div>
            <a
              className="contact-link"
              href="https://www.linkedin.com/in/maggie-h-nguyen"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-link__label">LinkedIn</span>
              <span className="contact-link__value">Maggie Nguyen</span>
            </a>
            <a
              className="contact-link"
              href="https://github.com/TsubasaTz"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-link__label">GitHub</span>
              <span className="contact-link__value">TsubasaTz</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
