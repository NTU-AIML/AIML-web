import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { CharHoverText } from "./hooks/useCharHover";

type NavLinkProps = {
    target: string;
    label: string;
};

function NavLink({ target, label }: NavLinkProps) {
    const location = useLocation();
    const isActive = location.pathname === `/${target}` || (target === 'Home' && location.pathname === '/');

    return (
        <Link 
            to={`/${target}`} 
            className={`nav-link ${isActive ? 'active' : ''}`}
            style={{
                position: 'relative',
                padding: '0.75rem 1.25rem',
                color: isActive ? 'var(--primary-blue-light)' : 'var(--text-secondary)',
                textDecoration: 'none',
                fontWeight: '500',
                fontSize: '1rem',
                transition: 'all var(--transition-normal)',
                borderRadius: 'var(--radius-lg)',
                background: 'transparent',
                overflow: 'hidden',
            }}
            onMouseEnter={(e) => {
                if (!isActive) {
                    e.currentTarget.style.background = 'rgba(26, 71, 216, 0.1)';
                    e.currentTarget.style.color = 'var(--primary-blue-light)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(26, 71, 216, 0.2)';
                }
            }}
            onMouseLeave={(e) => {
                if (!isActive) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                }
            }}
        >
            <CharHoverText text={label} variant="bounce" />
            {isActive && (
                <div style={{
                    position: 'absolute',
                    bottom: '4px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '24px',
                    height: '3px',
                    background: 'linear-gradient(90deg, var(--primary-blue), var(--primary-blue-light))',
                    borderRadius: '2px',
                    boxShadow: '0 0 8px rgba(26, 71, 216, 0.6)',
                }} />
            )}
            <div style={{
                position: 'absolute',
                top: '0',
                left: '0',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(26, 71, 216, 0.1), transparent)',
                transform: 'translateX(-100%)',
                transition: 'transform 0.6s ease-out',
                pointerEvents: 'none',
            }} className="nav-link-shimmer" />
        </Link>
    );
}

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} style={{
            padding: '1rem 0',
            transition: 'all var(--transition-normal)',
            background: isScrolled 
                ? 'rgba(10, 10, 10, 0.95)' 
                : 'rgba(10, 10, 10, 0.8)',
            backdropFilter: 'blur(10px)',
            borderBottom: `1px solid ${isScrolled ? 'rgba(0, 43, 186, 0.2)' : 'rgba(255, 255, 255, 0.1)'}`,
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '3rem',
            }}>
                <Link 
                    to="/Home" 
                    className="logo-link"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        textDecoration: 'none',
                        transition: 'transform var(--transition-normal)',
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <img 
                        src="/logo.png" 
                        alt="AIML Club Logo"
                        style={{
                            height: '40px',
                            width: 'auto',
                            borderRadius: 'var(--radius-sm)',
                            background: 'white',
                            padding: '4px',
                        }}
                    />
                    <span style={{
                        fontSize: '1.25rem',
                        fontWeight: '700',
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.025em',
                    }}>
                        <CharHoverText text="AIML Club" variant="wave" />
                    </span>
                </Link>

                <div className="nav-links" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2.5rem',
                }}>
                    <NavLink target="Home" label="Home" />
                    <NavLink target="About" label="About" />
                    <NavLink target="Events" label="Events" />
                    <NavLink target="Cactus" label="CACTUS" />
                    
                    <a 
                        href="https://t.me/CCDS_AIML"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{
                            fontSize: '0.875rem',
                            padding: '0.6rem 1.2rem',
                            marginLeft: '1rem',
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                            e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 43, 186, 0.4), 0 0 20px rgba(26, 71, 216, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0) scale(1)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                        }}
                    >
                        <CharHoverText text="Join Us" variant="bounce" />
                    </a>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;