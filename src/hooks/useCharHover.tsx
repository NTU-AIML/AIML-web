import React from 'react';

interface CharHoverProps {
  text: string;
  className?: string;
  variant?: 'bounce' | 'wave';
}

export const CharHoverText: React.FC<CharHoverProps> = ({ 
  text, 
  className = '', 
  variant = 'bounce' 
}) => {
  const containerClass = `char-hover-container ${variant === 'wave' ? 'wave' : ''} ${className}`;
  
  return (
    <span className={containerClass}>
      {text.split('').map((char, index) => (
        <span 
          key={index} 
          className="char-hover-char"
          style={{
            // Preserve spaces
            display: char === ' ' ? 'inline' : 'inline-block',
            width: char === ' ' ? '0.3em' : 'auto',
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};

export default CharHoverText;