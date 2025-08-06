import React from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import CheckroomIcon from '@mui/icons-material/Checkroom';
import StyleIcon from '@mui/icons-material/Style';
import PaletteIcon from '@mui/icons-material/Palette';
import FavoriteIcon from '@mui/icons-material/Favorite';
import DiamondIcon from '@mui/icons-material/Diamond';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import WatchIcon from '@mui/icons-material/Watch';
import RingVolumeIcon from '@mui/icons-material/RingVolume';

const SideContainer = styled(Box)<{ side: 'left' | 'right' }>(({ theme, side }) => ({
  position: 'fixed',
  top: 0,
  [side]: 0,
  width: '140px',
  height: '100vh',
  zIndex: 0,
  pointerEvents: 'none',
  background: `linear-gradient(${side === 'left' ? '90deg' : '270deg'}, 
    transparent 0%, 
    ${theme.palette.primary.main}05 50%, 
    transparent 100%)`,
  '@media (max-width: 768px)': {
    display: 'none',
  }
}));

const FloatingElement = styled(Box)<{
  top: string;
  delay: number;
  size: number;
}>(({ theme, top, delay, size }) => ({
  position: 'absolute',
  top,
  left: '50%',
  transform: 'translateX(-50%)',
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: '50%',
  background: `linear-gradient(45deg, ${theme.palette.primary.main}25, ${theme.palette.secondary.main}20)`,
  backdropFilter: 'blur(15px)',
  border: `1px solid ${theme.palette.primary.main}40`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  animation: `fashionFloat 10s ease-in-out infinite ${delay}s`,
  boxShadow: `0 8px 32px ${theme.palette.primary.main}20`,
  '& .MuiSvgIcon-root': {
    fontSize: `${size * 0.45}px`,
    color: theme.palette.primary.main,
    opacity: 0.8,
    filter: 'drop-shadow(0 2px 4px rgba(221, 160, 221, 0.3))',
  },
  '@keyframes fashionFloat': {
    '0%, 100%': { 
      transform: 'translateX(-50%) translateY(0px) rotate(0deg)',
      opacity: 0.7,
      scale: 1
    },
    '25%': {
      transform: 'translateX(-50%) translateY(-10px) rotate(90deg)',
      opacity: 0.9,
      scale: 1.05
    },
    '50%': { 
      transform: 'translateX(-50%) translateY(-20px) rotate(180deg)',
      opacity: 1,
      scale: 1.1
    },
    '75%': {
      transform: 'translateX(-50%) translateY(-10px) rotate(270deg)',
      opacity: 0.9,
      scale: 1.05
    }
  }
}));

const FashionImage = styled('img')<{
  top: string;
  side: 'left' | 'right';
  delay: number;
}>(({ theme, top, side, delay }) => ({
  position: 'absolute',
  top,
  [side]: '10px',
  width: '80px',
  height: '120px',
  objectFit: 'cover',
  borderRadius: '16px',
  opacity: 0.15,
  filter: 'blur(0.5px) grayscale(20%)',
  animation: `imageFloat 12s ease-in-out infinite ${delay}s`,
  border: `1px solid ${theme.palette.primary.main}20`,
  boxShadow: `0 4px 16px ${theme.palette.primary.main}15`,
  '@keyframes imageFloat': {
    '0%, 100%': { 
      opacity: 0.15,
      transform: 'scale(1) rotate(0deg)',
    },
    '50%': { 
      opacity: 0.25,
      transform: 'scale(1.05) rotate(2deg)',
    }
  }
}));

const HangerElement = styled(Box)<{
  top: string;
  side: 'left' | 'right';
  delay: number;
}>(({ theme, top, side, delay }) => ({
  position: 'absolute',
  top,
  [side]: '20px',
  width: '60px',
  height: '40px',
  background: 'transparent',
  border: `2px solid ${theme.palette.primary.main}40`,
  borderRadius: '30px 30px 0 0',
  animation: `hangerSway 8s ease-in-out infinite ${delay}s`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '-8px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '8px',
    height: '8px',
    background: theme.palette.primary.main + '60',
    borderRadius: '50%',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: '-20px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '2px',
    height: '20px',
    background: theme.palette.primary.main + '40',
  },
  '@keyframes hangerSway': {
    '0%, 100%': { 
      transform: 'rotate(0deg)',
      opacity: 0.6
    },
    '25%': {
      transform: 'rotate(3deg)',
      opacity: 0.8
    },
    '50%': { 
      transform: 'rotate(0deg)',
      opacity: 1
    },
    '75%': {
      transform: 'rotate(-3deg)',
      opacity: 0.8
    }
  }
}));

const WaveElement = styled(Box)<{ side: 'left' | 'right' }>(({ theme, side }) => ({
  position: 'absolute',
  top: '25%',
  [side]: side === 'left' ? '-30px' : '-30px',
  width: '80px',
  height: '300px',
  background: `linear-gradient(${side === 'left' ? '45deg' : '-45deg'}, 
    ${theme.palette.primary.main}12, 
    ${theme.palette.secondary.main}08,
    ${theme.palette.primary.light}10)`,
  borderRadius: side === 'left' ? '0 40px 40px 0' : '40px 0 0 40px',
  animation: `fashionWave 8s ease-in-out infinite`,
  backdropFilter: 'blur(10px)',
  border: `1px solid ${theme.palette.primary.main}20`,
  '@keyframes fashionWave': {
    '0%, 100%': { 
      transform: 'scaleY(1) scaleX(1)',
      opacity: 0.4
    },
    '50%': { 
      transform: 'scaleY(1.15) scaleX(1.1)',
      opacity: 0.7
    }
  }
}));

const SideDecorations: React.FC = () => {
  return (
    <>
      {/* Left Side - Fashion Elements */}
      <SideContainer side="left">
        {/* Clothing Hangers */}
        <HangerElement top="12%" side="left" delay={0} />
        <HangerElement top="45%" side="left" delay={3} />
        <HangerElement top="78%" side="left" delay={1.5} />

        {/* Fashion Icons */}
        <FloatingElement top="25%" delay={0} size={65}>
          <CheckroomIcon />
        </FloatingElement>
        <FloatingElement top="35%" delay={2.5} size={55}>
          <ShoppingBagIcon />
        </FloatingElement>
        <FloatingElement top="60%" delay={4} size={60}>
          <StyleIcon />
        </FloatingElement>
        <FloatingElement top="85%" delay={1} size={50}>
          <PaletteIcon />
        </FloatingElement>

        {/* Fashion Images */}
        <FashionImage
          src="https://images.unsplash.com/photo-1631725232387-271a7759e8b4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxjbG90aGluZyUyMHdhcmRyb2JlJTIwZmFzaGlvbiUyMGRyZXNzZXN8ZW58MHwxfHx8MTc1NDQzNjcyM3ww&ixlib=rb-4.1.0&q=85"
          alt="stylish clothing collection with dresses, shirts, fashion wardrobe elements - Chloe Frost-Smith on Unsplash"
          top="50%"
          side="left"
          delay={2}
          width="80"
          height="120"
        />

        <WaveElement side="left" />
      </SideContainer>

      {/* Right Side - Accessories & Style */}
      <SideContainer side="right">
        {/* More Hangers */}
        <HangerElement top="18%" side="right" delay={1} />
        <HangerElement top="55%" side="right" delay={2.5} />
        <HangerElement top="82%" side="right" delay={0.5} />

        {/* Accessory Icons */}
        <FloatingElement top="30%" delay={1} size={60}>
          <LocalMallIcon />
        </FloatingElement>
        <FloatingElement top="42%" delay={3} size={55}>
          <DiamondIcon />
        </FloatingElement>
        <FloatingElement top="68%" delay={0.5} size={65}>
          <AutoAwesomeIcon />
        </FloatingElement>
        <FloatingElement top="15%" delay={2.5} size={50}>
          <WatchIcon />
        </FloatingElement>
        <FloatingElement top="90%" delay={4} size={55}>
          <FavoriteIcon />
        </FloatingElement>

        {/* Fashion Accessories Image */}
        <FashionImage
          src="https://images.unsplash.com/photo-1729518969102-affdd3ae6d7a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxMHx8ZmFzaGlvbiUyMGFjY2Vzc29yaWVzJTIwamV3ZWxyeSUyMGJhZ3N8ZW58MHwxfHx8MTc1NDQzNjcyM3ww&ixlib=rb-4.1.0&q=85"
          alt="collection of fashion accessories including jewelry, bags, shoes, elegant styling elements - Elizabeth Marriott on Unsplash"
          top="35%"
          side="right"
          delay={1.5}
          width="80"
          height="120"
        />

        <WaveElement side="right" />
      </SideContainer>
    </>
  );
};

export default SideDecorations;