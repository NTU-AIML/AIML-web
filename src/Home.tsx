import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="animate-fade-in-up" style={{
            textAlign: 'center',
            position: 'relative',
            zIndex: 1,
            maxWidth: '800px',
            margin: '0 auto',
          }}>
            <h1 style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: '700',
              marginBottom: 'var(--spacing-xl)',
              background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--primary-blue-light) 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: '1.1',
            }}>
              NTU Artificial Intelligence &amp; Machine Learning Club
            </h1>
            <p style={{
              fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
              color: 'var(--text-secondary)',
              marginBottom: 'var(--spacing-2xl)',
              lineHeight: '1.6',
            }}>
              A vibrant community for enthusiasts and learners passionate about
              Artificial Intelligence and Machine Learning
            </p>
            <div style={{
              display: 'flex',
              gap: 'var(--spacing-lg)',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              <a 
                href="https://t.me/CCDS_AIML"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
              >
                Join Telegram
              </a>
              <Link 
                to="/About"
                className="btn-secondary"
                style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-2" style={{ alignItems: 'center', gap: 'var(--spacing-3xl)' }}>
            <div className="animate-slide-in-left">
              <h2 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--text-primary)' }}>
                What Is The AIML Club?
              </h2>
              <p style={{ 
                fontSize: '1.1rem', 
                marginBottom: 'var(--spacing-lg)',
                color: 'var(--text-secondary)'
              }}>
                A vibrant community for enthusiasts and learners passionate about
                Artificial Intelligence and Machine Learning.
              </p>
              <p style={{ 
                fontSize: '1.1rem', 
                color: 'var(--text-secondary)'
              }}>
                Whether you're a beginner eager to learn or an expert looking to share
                your knowledge, the AIML Club is the place for you.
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
                  src="/Home1.png" 
                  alt="AIML Club Community" 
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

      {/* Our Goals Section */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--spacing-3xl)' }}>
            <h2 style={{ color: 'var(--text-primary)' }}>Our Goals</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
              We're committed to fostering innovation, education, and collaboration in the AI/ML community
            </p>
          </div>
          
          <div className="grid grid-cols-4">
            {/* Education Card */}
            <div className="card">
              <div style={{
                background: 'var(--gradient-primary)',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 'var(--spacing-lg)',
                color: 'white',
              }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 style={{ 
                marginBottom: 'var(--spacing-md)', 
                color: 'var(--text-primary)',
                fontSize: '1.25rem'
              }}>
                Education
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Offering resources and opportunities to learn about AI/ML concepts,
                tools, and techniques.
              </p>
            </div>

            {/* Collaboration Card */}
            <div className="card">
              <div style={{
                background: 'var(--gradient-primary)',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 'var(--spacing-lg)',
                color: 'white',
              }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2M21 9V7L15 5.5V4C15 1.8 13.2 0 11 0H13C10.8 0 9 1.8 9 4V5.5L3 7V9L9 7.5V22H11V7.5L21 9Z"/>
                </svg>
              </div>
              <h3 style={{ 
                marginBottom: 'var(--spacing-md)', 
                color: 'var(--text-primary)',
                fontSize: '1.25rem'
              }}>
                Collaboration
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Bringing together like-minded individuals to work on cutting-edge
                projects and share knowledge.
              </p>
            </div>

            {/* Innovation Card */}
            <div className="card">
              <div style={{
                background: 'var(--gradient-primary)',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 'var(--spacing-lg)',
                color: 'white',
              }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 style={{ 
                marginBottom: 'var(--spacing-md)', 
                color: 'var(--text-primary)',
                fontSize: '1.25rem'
              }}>
                Innovation
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Encouraging the development of impactful solutions to real-world
                problems using AI/ML technologies.
              </p>
            </div>

            {/* Networking Card */}
            <div className="card">
              <div style={{
                background: 'var(--gradient-primary)',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 'var(--spacing-lg)',
                color: 'white',
              }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2M4 18v-4h3v4h2v-7.5c0-1.1-.9-2-2-2h-3c-1.1 0-2 .9-2 2v7.5h2M12.5 11.5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5.67 1.5 1.5 1.5 1.5-.67 1.5-1.5M15.5 6c-.83 0-1.5.67-1.5 1.5S14.67 9 15.5 9 17 8.33 17 7.5 16.33 6 15.5 6"/>
                </svg>
              </div>
              <h3 style={{ 
                marginBottom: 'var(--spacing-md)', 
                color: 'var(--text-primary)',
                fontSize: '1.25rem'
              }}>
                Networking
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Connecting members with industry experts, researchers, and
                organizations for growth and exposure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CACTUS Section */}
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
                  src="/Home2.png" 
                  alt="CACTUS Team" 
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
                What We Do
              </h2>
              <p style={{ 
                fontSize: '1.1rem', 
                marginBottom: 'var(--spacing-lg)',
                color: 'var(--text-secondary)'
              }}>
                Learn more about CCDS AI Competition Team for Undergraduate Students
                (CACTUS) - our competitive programming and research division.
              </p>
              <Link 
                to="/Cactus"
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
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                Explore CACTUS
              </Link>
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
              Ready to Start Your AI Journey?
            </h2>
            <p style={{ 
              fontSize: '1.2rem',
              color: 'rgba(255, 255, 255, 0.9)',
              marginBottom: 'var(--spacing-2xl)',
              maxWidth: '600px',
              margin: '0 auto var(--spacing-2xl) auto'
            }}>
              Open to all students. No prior experience required!
              Join our community and start exploring the exciting world of AI and ML.
            </p>
            <div style={{
              display: 'flex',
              gap: 'var(--spacing-lg)',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              <a 
                href="https://t.me/CCDS_AIML"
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
                  <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/>
                </svg>
                Join Telegram
              </a>
              <Link 
                to="/About"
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
                Learn More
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

export default Home;