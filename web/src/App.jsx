import { useState } from 'react'
import Opportunities from './pages/Opportunities'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Compass,
  GraduationCap,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import "./App.css";
import Companies from './pages/Companies'
import Resources from './pages/Resources'
import AdminContributions from './pages/AdminContributions'
import ContributionForm from './pages/ContributionForm'
import AdminGate from './components/AdminGate'


const pathways = [
  {
    number: "01",
    title: "Explore opportunities",
    description: "Find internships, co-ops, and full-time roles across the PM ecosystem.",
    icon: BriefcaseBusiness,
    link: "#opportunities",
  },
  {
    number: "02",
    title: "Discover companies",
    description: "Learn about teams, hiring processes, and what it's like to work there.",
    icon: Building2,
    link: "#companies",

  },
  {
    number: "03",
    title: "Build your skills",
    description: "Access practical resources to prepare for your next career move.",
    icon: GraduationCap,
    link: "#resources",
  },
  {
    number: "04",
    title: "Find your people",
    description: "Connect with aspiring PMs and learn from people already in the field.",
    icon: Users,
    link: "#community",
  },
];

const categories = [
  "Product Management",
  "Technical Program Management",
  "Engineering Program Management",
  "Product Operations",
];

function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    if (window.location.pathname === '/admin/contributions') {
      return 'admin'
    }

    if (window.location.pathname === '/contribute') {
      return 'contribute'
    }

    return 'home'
  })

  return (
    <div className="app">
      {currentPage !== 'admin' && (
        <>
          <div className="announcement">

        <span className="announcement-dot" />
        A better way to navigate a career in product.
        <ArrowUpRight size={14} />
      </div>

      <header className="navbar">
        <a
          className="brand"
          href="#"
          onClick={() => setCurrentPage('home')}
        >
          <span className="brand-mark">P.</span>
          <span>PM Recruiting Hub</span>
        </a>

        <nav className="nav-links">
            <a
              href="#"
              onClick={(event) => {
                event.preventDefault()
                setCurrentPage('opportunities')
              }}
            >
              Opportunities
            </a>
            
            <a
              href="#companies"
              onClick={(event) => {
                event.preventDefault()
                setCurrentPage('companies')
              }}
            >
              Companies
            </a>

            <a
              href="#resources"
              onClick={(event) => {
                event.preventDefault()
                setCurrentPage('resources')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              Resources
            </a>

            <a
              href={currentPage === 'home' ? '#community' : '#'}
              onClick={() => setCurrentPage('home')}
            >
              Community
            </a>
          </nav>

        <div className="nav-actions">
          <button className="nav-search" aria-label="Search">
            <Search size={18} />
          </button>

          <button
            className="nav-cta"
            onClick={() => {
              setCurrentPage('contribute')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            Share an experience <ArrowUpRight size={15} />
          </button>
        </div>
      </header>
            </>
    )}

    {currentPage === 'admin' ? (
    <AdminGate>
      <AdminContributions />
    </AdminGate>

    ) : currentPage === 'contribute' ? (
      <ContributionForm />
    ) : currentPage === 'opportunities' ? (
      <Opportunities />

    ) : currentPage === 'companies' ? (
      <Companies />
    ) : currentPage === 'resources' ? (
      <Resources />
    ) : (
      <main>

        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              THE PRODUCT CAREER ECOSYSTEM
            </div>

            <h1>
              Your next move
              <br />
              in <span>product</span>
              <br />
              starts here<span className="hero-period">.</span>
            </h1>

            <p className="hero-description">
              Find opportunities. Learn from the community. Build the skills
              and connections to make your next career move.
            </p>

            <div className="hero-actions">
              <button
                className="button-primary"
                onClick={() => setCurrentPage('opportunities')}
              >
                Explore opportunities <ArrowUpRight size={17} />
              </button>
              <a className="button-secondary" href="#community">
                Meet the community <ArrowRight size={17} />
              </a>
            </div>

            <div className="hero-footnote">
              <span className="footnote-avatars">
                <span>P</span>
                <span>M</span>
                <span>+</span>
              </span>
              <span>Built for everyone building a career in product.</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-topline">
              <span>YOUR CAREER, IN MOTION</span>
              <span>01 / 04</span>
            </div>

            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />

            <div className="art-stamp">
              <span>PM</span>
              <span>RH</span>
            </div>

            <div className="art-card art-card-main">
              <span className="art-card-label">THE NEXT CHAPTER</span>
              <div className="art-card-title">
                Make your
                <br />
                <span>move.</span>
              </div>
              <ArrowDownRight className="art-arrow" size={52} strokeWidth={1.3} />
              <div className="art-card-bottom">
                <span>EXPLORE WHAT'S POSSIBLE</span>
                <span>↗</span>
              </div>
            </div>

            <div className="floating-note note-one">
              <Compass size={17} />
              <span>Find your direction</span>
            </div>

            <div className="floating-note note-two">
              <Sparkles size={17} />
              <span>Build what's next</span>
            </div>

            <div className="art-index">PMRH — 2026</div>
          </div>
        </section>

        <section className="category-strip">
          <span className="strip-label">EXPLORE YOUR PATH</span>
          <div className="category-list">
            {categories.map((category) => (
              <span className="category-item" key={category}>
                {category} <ArrowUpRight size={13} />
              </span>
            ))}
          </div>
        </section>

        <section className="pathways section-padding">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                MORE THAN A JOB BOARD
              </div>
              <h2>
                Everything you need
                <br />
                to <span>move forward.</span>
              </h2>
            </div>
            <p>
              A career in product doesn't come with a single roadmap.
              We're bringing the opportunities, knowledge, and people
              together to help you find yours.
            </p>
          </div>

          <div className="pathway-grid">
            {pathways.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  href={
                    item.number === "01"
                      ? "#opportunities"
                      : item.number === "02"
                        ? "#companies"
                        : item.number === "04"
                          ? "#community"
                          : "#resources"
                  }
                  className="pathway-card"
                  key={item.number}
                  onClick={(event) => {
                    event.preventDefault();

                    if (item.number === "01") {
                      setCurrentPage("opportunities");
                      window.scrollTo({ top: 0, behavior: "smooth" });

                    } else if (item.number === "02") {
                      setCurrentPage("companies");
                      window.scrollTo({ top: 0, behavior: "smooth" });

                    } else if (item.number === "03") {
                      setCurrentPage("resources");
                      setTimeout(() => {
                        document.getElementById("resources")?.scrollIntoView({
                          behavior: "smooth",
                        });
                      }, 100);

                    } else if (item.number === "04") {
                      setCurrentPage("home");
                      setTimeout(() => {
                        document.getElementById("community")?.scrollIntoView({
                          behavior: "smooth",
                        });
                      }, 100);
                    }
                  }}
                >
                  <div className="pathway-top">
                    <span>{item.number} / 04</span>
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <div className="pathway-bottom">
                    <span>EXPLORE</span>
                    <ArrowUpRight size={18} />
                  </div>
                </a>
              );
            })}
          </div>

        </section>

        <section className="community-banner" id="community">
          <div>
            <div className="eyebrow light-eyebrow">
              <span className="eyebrow-line" />
              YOU DON'T HAVE TO FIGURE IT OUT ALONE
            </div>
            <h2>
              Better together.
              <br />
              <span>Further together.</span>
            </h2>
          </div>
          <div className="community-right">
            <p>
              Meet people navigating the same journey, share what you've
              learned, and get a little closer to where you want to be.
            </p>
            <a href="#resources" className="community-link">
              Find your community <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="community-decoration">P.</div>
        </section>

        <section className="closing section-padding" id="resources">
          <span>YOUR NEXT CHAPTER STARTS WITH A FIRST STEP.</span>
          <a href="#opportunities">
            Let's get moving <ArrowUpRight size={17} />
          </a>
        </section>
      </main>
    )}

      {currentPage !== 'admin' && (
        <footer className="footer" id="companies">
        <a className="brand footer-brand" href="#">
          <span className="brand-mark">P.</span>
          <span>PM Recruiting Hub</span>
        </a>
        <span>Built for the people building what's next.</span>
        <span>© 2026 PM Recruiting Hub</span>
      </footer>
      )}
    </div>
  );
}

export default App;
