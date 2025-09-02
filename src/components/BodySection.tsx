import React from 'react';
import '../styles/BodySection.css';

interface BodySectionProps {
  children: React.ReactNode;
  gap?: number | string;
  wrap?: boolean;
  justify?: 'center' | 'flex-start' | 'flex-end' | 'space-between' | 'space-around';
  className?: string;
  style?: React.CSSProperties;
}

const BodySection: React.FC<BodySectionProps> = ({
  children,
  gap = 32,
  wrap = true,
  justify = 'center',
  className = '',
  style = {},
}) => {
  return (
    <div
      className={`body-section ${className}`}
      style={{
        display: 'flex',
        gap,
        flexWrap: wrap ? 'wrap' : 'nowrap',
        justifyContent: justify,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export default BodySection;
