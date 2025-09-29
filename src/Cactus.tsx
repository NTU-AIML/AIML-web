import { Link } from "react-router-dom";
import { CharHoverText } from "./hooks/useCharHover";

function Cactus() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero" style={{ minHeight: '70vh' }}>
        <div className="container">
          <div className="animate-fade-in-up" style={{
            textAlign: 'center',
            position: 'relative',
            zIndex: 1,
            maxWidth: '900px',
            margin: '0 auto',
          }}>
            <h1 style={{
              fontSize: 'clamp(3rem, 8vw, 5rem)',
              fontWeight: '700',
              marginBottom: 'var(--spacing-xl)',
              background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--primary-blue-light) 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: '1.1',
            }}>
              CACTUS
            </h1>
            <p style={{
              fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
              color: 'var(--text-secondary)',
              marginBottom: 'var(--spacing-md)',
              fontWeight: '600',
            }}>
              CCDS AI Competition Team for Undergraduate Students
            </p>
            <p style={{
              fontSize: 'clamp(1rem, 2vw, 1.3rem)',
              color: 'var(--text-muted)',
              marginBottom: 'var(--spacing-2xl)',
              lineHeight: '1.6',
            }}>
              Your pathway to AI competition excellence
            </p>
            <div style={{
              display: 'flex',
              gap: 'var(--spacing-lg)',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              <a 
                href="https://forms.office.com/r/uY83afE3W3"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}
              >
                <CharHoverText text="Apply Now" variant="bounce" />
              </a>
              <Link 
                to="/Home"
                className="btn-secondary"
                style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}
              >
                <CharHoverText text="Back to Home" variant="bounce" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What is CACTUS Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-2" style={{ alignItems: 'center', gap: 'var(--spacing-3xl)' }}>
            <div className="animate-slide-in-left">
              <h2 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--text-primary)' }}>
                What is CACTUS?
              </h2>
              <p style={{ 
                fontSize: '1.1rem', 
                marginBottom: 'var(--spacing-lg)',
                color: 'var(--text-secondary)'
              }}>
                <strong style={{ color: 'var(--primary-blue-light)' }}>CCDS AI Competition Team for Undergraduate Students</strong> (CACTUS)
                is a program designed to help students succeed in AI competitions.
              </p>
              <p style={{ 
                fontSize: '1.1rem', 
                color: 'var(--text-secondary)'
              }}>
                We provide everything you need: expert guidance, training, and
                computing resources. Whether you're driven to excel in AI or eager to
                take your skills to the next level, CACTUS is your pathway to success.
              </p>
            </div>
            <div className="animate-fade-in" style={{ 
              display: 'flex', 
              justifyContent: 'center',
              transform: 'perspective(1000px) rotateY(-5deg)',
            }}>
              <div style={{
                background: 'var(--gradient-card)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--spacing-xl)',
                border: '1px solid rgba(0, 43, 186, 0.2)',
                boxShadow: 'var(--shadow-xl)',
              }}>
                <img 
                  src="/cactus.png" 
                  alt="CACTUS Team" 
                  style={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: 'var(--radius-lg)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--spacing-3xl)' }}>
            <h2 style={{ color: 'var(--text-primary)' }}>What We Offer</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
              Everything you need to excel in AI competitions
            </p>
          </div>
          
          <div className="grid grid-cols-2">
            {/* Expert Training Card */}
            <div className="card">
              <div style={{
                background: 'var(--gradient-primary)',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 'var(--spacing-lg)',
                color: 'white',
              }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2M21 9V7L15 5.5V4C15 1.8 13.2 0 11 0H13C10.8 0 9 1.8 9 4V5.5L3 7V9L9 7.5V22H11V7.5L21 9Z"/>
                </svg>
              </div>
              <h3 style={{ 
                marginBottom: 'var(--spacing-md)', 
                color: 'var(--text-primary)',
                fontSize: '1.5rem'
              }}>
                Expert Training
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                Gain a competitive edge with guidance from professors and industry
                professionals, tailored specifically for excelling in AI competitions.
              </p>
            </div>

            {/* Computing Resources Card */}
            <div className="card">
              <div style={{
                background: 'var(--gradient-primary)',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 'var(--spacing-lg)',
                color: 'white',
              }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M4,6V18H20V6H4M6,8H18V16H6V8Z"/>
                </svg>
              </div>
              <h3 style={{ 
                marginBottom: 'var(--spacing-md)', 
                color: 'var(--text-primary)',
                fontSize: '1.5rem'
              }}>
                Computing Resources
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                Access high-performance GPUs for model training and efficient
                inference to meet the rigorous demands of AI competitions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Video Section */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--spacing-3xl)' }}>
            <h2 style={{ color: 'var(--text-primary)' }}>Promotional Video</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              Learn more about CACTUS and our mission
            </p>
          </div>
          
          <div style={{
            maxWidth: '900px',
            margin: '0 auto',
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-xl)',
            border: '1px solid rgba(0, 43, 186, 0.2)',
          }}>
            <div style={{
              width: '100%',
              aspectRatio: '16/9',
              position: 'relative',
            }}>
              <video
                controls
                src="/cactus_promotion_video.MP4"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Recruitment Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-2" style={{ alignItems: 'center', gap: 'var(--spacing-3xl)' }}>
            <div className="animate-fade-in" style={{ 
              display: 'flex', 
              justifyContent: 'center',
              transform: 'perspective(1000px) rotateY(5deg)',
            }}>
              <div style={{
                background: 'var(--gradient-card)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--spacing-xl)',
                border: '1px solid rgba(0, 43, 186, 0.2)',
                boxShadow: 'var(--shadow-xl)',
              }}>
                <img 
                  src="/cactus2.jpg" 
                  alt="CACTUS Recruitment" 
                  style={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: 'var(--radius-lg)',
                  }}
                />
              </div>
            </div>
            <div className="animate-slide-in-left">
              <h2 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--text-primary)' }}>
                Recruitment Open
              </h2>
              <div style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                <p style={{ marginBottom: 'var(--spacing-md)' }}>
                  We are excited to announce that recruitment for CACTUS opens from{" "}
                  <strong style={{ color: 'var(--primary-blue-light)' }}>3 - 11 Feb 2025</strong>!
                </p>
                <p style={{ marginBottom: 'var(--spacing-lg)' }}>
                  We're looking for experienced and competent{" "}
                  <strong style={{ color: 'var(--primary-blue-light)' }}>Team Leaders</strong> to spearhead teams in AI competitions.
                </p>
                <div style={{ 
                  background: 'var(--bg-card)',
                  padding: 'var(--spacing-lg)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid rgba(0, 43, 186, 0.1)',
                  marginBottom: 'var(--spacing-xl)',
                }}>
                  <h4 style={{ 
                    color: 'var(--text-primary)', 
                    marginBottom: 'var(--spacing-md)',
                    fontSize: '1.2rem'
                  }}>
                    Team Leader Responsibilities:
                  </h4>
                  <ul style={{ 
                    paddingLeft: '1.5rem', 
                    color: 'var(--text-secondary)',
                    lineHeight: '1.8',
                  }}>
                    <li>Lead a team to compete in AI competitions</li>
                    <li>Recruit team members for AI competitions</li>
                    <li>Request and manage team's compute resources</li>
                    <li>Request for relevant training from professors and industry experts</li>
                  </ul>
                </div>
              </div>
              <a 
                href="https://forms.office.com/r/uY83afE3W3"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M19 19H5V5H19V19Z"/>
                </svg>
                <CharHoverText text="Register as Team Leader" variant="bounce" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section" style={{ 
        background: 'var(--gradient-primary)',
        textAlign: 'center' 
      }}>
        <div className="container">
          <div className="animate-fade-in-up">
            <h2 style={{ 
              color: 'white',
              marginBottom: 'var(--spacing-lg)',
              fontSize: 'clamp(2rem, 4vw, 3rem)'
            }}>
              Ready to Compete in AI?
            </h2>
            <p style={{ 
              fontSize: '1.2rem',
              color: 'rgba(255, 255, 255, 0.9)',
              marginBottom: 'var(--spacing-2xl)',
              maxWidth: '600px',
              margin: '0 auto var(--spacing-2xl) auto'
            }}>
              Join CACTUS and take your AI skills to the next level with expert guidance,
              cutting-edge resources, and a competitive community.
            </p>
            <div style={{
              display: 'flex',
              gap: 'var(--spacing-lg)',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              <a 
                href="https://forms.office.com/r/uY83afE3W3"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: 'white',
                  color: 'var(--primary-blue)',
                  padding: '1rem 2.5rem',
                  borderRadius: 'var(--radius-md)',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '1.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all var(--transition-normal)',
                  boxShadow: 'var(--shadow-lg)',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-xl)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M19 19H5V5H19V19Z"/>
                </svg>
                <CharHoverText text="Apply Today" variant="bounce" />
              </a>
              <Link 
                to="/Home"
                style={{
                  background: 'transparent',
                  color: 'white',
                  padding: '1rem 2.5rem',
                  borderRadius: 'var(--radius-md)',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '1.1rem',
                  border: '2px solid white',
                  transition: 'all var(--transition-normal)',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = 'white';
                  e.currentTarget.style.color = 'var(--primary-blue)';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <CharHoverText text="Learn More" variant="bounce" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Hero Image */}
      <div style={{ 
        position: 'relative',
        height: '300px',
        overflow: 'hidden'
      }}>
        <img
          src="/Home3.png"
          alt="AIML Club Community"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.7)'
          }}
        />
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(45deg, rgba(0, 43, 186, 0.3), transparent)',
        }}/>
      </div>
    </div>
  );
}

export default Cactus;