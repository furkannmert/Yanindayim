import React from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import DiamondIcon from '@mui/icons-material/Diamond';
import FavoriteIcon from '@mui/icons-material/Favorite';
import StarIcon from '@mui/icons-material/Star';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import LocalFloristIcon from '@mui/icons-material/LocalFlorist';
import CheckroomIcon from '@mui/icons-material/Checkroom';
import StyleIcon from '@mui/icons-material/Style';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';

const FloatingShape = styled(Box)<{ 
  size: number; 
  top: string; 
  left: string; 
  delay: number;
  color: string;
}>(({ theme, size, top, left, delay, color }) => ({
  position: 'absolute',
  width: `${size}px`,
  height: `${size}px`,
  top,
  left,
  borderRadius: '50%',
  background: `linear-gradient(45deg, ${color}20, ${color}40)`,
  backdropFilter: 'blur(10px)',
  border: `1px solid ${color}30`,
  animation: `float 6s ease-in-out infinite ${delay}s`,
  zIndex: 0,
  '@keyframes float': {
    '0%, 100%': { 
      transform: 'translateY(0px) rotate(0deg)',
      opacity: 0.6
    },
    '50%': { 
      transform: 'translateY(-20px) rotate(180deg)',
      opacity: 1
    }
  }
}));

const GeometricShape = styled(Box)<{
  width: number;
  height: number;
  top: string;
  right?: string;
  left?: string;
  rotation: number;
  delay: number;
}>(({ theme, width, height, top, right, left, rotation, delay }) => ({
  position: 'absolute',
  width: `${width}px`,
  height: `${height}px`,
  top,
  right,
  left,
  background: `linear-gradient(${rotation}deg, ${theme.palette.primary.main}15, ${theme.palette.secondary.main}15)`,
  backdropFilter: 'blur(15px)',
  border: `1px solid ${theme.palette.primary.main}20`,
  borderRadius: '20px',
  transform: `rotate(${rotation}deg)`,
  animation: `breathe 8s ease-in-out infinite ${delay}s`,
  zIndex: 0,
  '@keyframes breathe': {
    '0%, 100%': { 
      transform: `rotate(${rotation}deg) scale(1)`,
      opacity: 0.3
    },
    '50%': { 
      transform: `rotate(${rotation + 10}deg) scale(1.1)`,
      opacity: 0.6
    }
  }
}));

const FloatingIcon = styled(Box)<{
  top: string;
  left?: string;
  right?: string;
  delay: number;
  color: string;
}>(({ theme, top, left, right, delay, color }) => ({
  position: 'absolute',
  top,
  left,
  right,
  zIndex: 1,
  color: color,
  opacity: 0.4,
  animation: `iconFloat 10s ease-in-out infinite ${delay}s`,
  '& .MuiSvgIcon-root': {
    fontSize: '2rem',
    filter: 'drop-shadow(0 4px 8px rgba(221, 160, 221, 0.3))',
  },
  '@keyframes iconFloat': {
    '0%, 100%': { 
      transform: 'translateY(0px) rotate(0deg)',
      opacity: 0.4
    },
    '25%': { 
      transform: 'translateY(-15px) rotate(90deg)',
      opacity: 0.7
    },
    '50%': { 
      transform: 'translateY(-10px) rotate(180deg)',
      opacity: 0.5
    },
    '75%': { 
      transform: 'translateY(-20px) rotate(270deg)',
      opacity: 0.8
    }
  }
}));

const PatternOverlay = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundImage: `
    radial-gradient(circle at 20% 30%, ${theme.palette.primary.main}08 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, ${theme.palette.secondary.main}08 0%, transparent 50%),
    radial-gradient(circle at 40% 80%, ${theme.palette.primary.light}06 0%, transparent 50%)
  `,
  zIndex: 0,
  pointerEvents: 'none',
}));

const DecorativeImage = styled('img')(({ theme }) => ({
  position: 'absolute',
  opacity: 0.1,
  borderRadius: '20px',
  filter: 'blur(1px)',
  animation: 'fadeInOut 12s ease-in-out infinite',
  zIndex: 0,
  '@keyframes fadeInOut': {
    '0%, 100%': { opacity: 0.1, transform: 'scale(1)' },
    '50%': { opacity: 0.2, transform: 'scale(1.05)' }
  }
}));

const DecorativeElements: React.FC = () => {
  return (
    <>
      <PatternOverlay />
      
      {/* Floating Shapes */}
      <FloatingShape 
        size={80} 
        top="15%" 
        left="5%" 
        delay={0} 
        color="#DDA0DD"
      />
      <FloatingShape 
        size={60} 
        top="60%" 
        left="8%" 
        delay={2} 
        color="#D2B48C"
      />
      <FloatingShape 
        size={100} 
        top="25%" 
        left="85%" 
        delay={1} 
        color="#C8A2C8"
      />
      <FloatingShape 
        size={70} 
        top="70%" 
        left="90%" 
        delay={3} 
        color="#E6E6FA"
      />

      {/* Geometric Shapes */}
      <GeometricShape
        width={120}
        height={80}
        top="10%"
        right="10%"
        rotation={15}
        delay={0}
      />
      <GeometricShape
        width={90}
        height={120}
        top="45%"
        left="2%"
        rotation={-20}
        delay={1.5}
      />
      <GeometricShape
        width={100}
        height={60}
        top="75%"
        right="5%"
        rotation={30}
        delay={2.5}
      />

      {/* Floating Icons - Fashion Theme */}
      <FloatingIcon top="20%" left="12%" delay={0} color="#DDA0DD">
        <CheckroomIcon />
      </FloatingIcon>
      <FloatingIcon top="35%" right="15%" delay={1} color="#D2B48C">
        <StyleIcon />
      </FloatingIcon>
      <FloatingIcon top="55%" left="10%" delay={2} color="#C8A2C8">
        <ShoppingBagIcon />
      </FloatingIcon>
      <FloatingIcon top="80%" right="12%" delay={3} color="#DDA0DD">
        <DiamondIcon />
      </FloatingIcon>
      <FloatingIcon top="40%" left="3%" delay={1.5} color="#8B4513">
        <FavoriteIcon />
      </FloatingIcon>
      <FloatingIcon top="65%" right="8%" delay={2.5} color="#E6E6FA">
        <AutoAwesomeIcon />
      </FloatingIcon>
      <FloatingIcon top="15%" left="8%" delay={3.5} color="#C8A2C8">
        <StarIcon />
      </FloatingIcon>
      <FloatingIcon top="75%" right="5%" delay={0.5} color="#D2B48C">
        <LocalFloristIcon />
      </FloatingIcon>

      {/* Decorative Fashion Images */}
      <DecorativeImage
        src="https://images.unsplash.com/photo-1641934823422-af027a1a3376?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw2fHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5JTIwYmFnc3xlbnwwfDF8fHwxNzU0NDM2NzIzfDA&ixlib=rb-4.1.0&q=85"
        alt="collection of fashion accessories including jewelry, bags, shoes, elegant styling elements - MADEINEGYPT.CA on Unsplash"
        width="140"
        height="140"
        style={{
          top: '25%',
          left: '1%',
        }}
      />
      <DecorativeImage
        src="https://images.unsplash.com/photo-1598600815245-f806c8259e1e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHxjbG90aGluZyUyMHdhcmRyb2JlJTIwZmFzaGlvbiUyMGRyZXNzZXN8ZW58MHwxfHx8MTc1NDQzNjcyM3ww&ixlib=rb-4.1.0&q=85"
        alt="stylish clothing collection with dresses, shirts, fashion wardrobe elements - billow926 on Unsplash"
        width="130"
        height="130"
        style={{
          top: '55%',
          right: '2%',
        }}
      />
      <DecorativeImage
        src="https://images.unsplash.com/photo-1729518968988-7d79b9d8719c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5JTIwYmFnc3xlbnwwfDF8fHwxNzU0NDM2NzIzfDA&ixlib=rb-4.1.0&q=85"
        alt="collection of fashion accessories including jewelry, bags, shoes, elegant styling elements - Elizabeth Marriott on Unsplash"
        width="110"
        height="110"
        style={{
          top: '70%',
          left: '4%',
        }}
      />
    </>
  );
};

export default DecorativeElements;