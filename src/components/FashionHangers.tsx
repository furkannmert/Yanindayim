import React from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const HangerContainer = styled(Box)<{
  top: string;
  left?: string;
  right?: string;
  delay: number;
  size: number;
}>(({ theme, top, left, right, delay, size }) => ({
  position: 'absolute',
  top,
  left,
  right,
  width: `${size}px`,
  height: `${size * 0.6}px`,
  zIndex: 1,
  animation: `hangerSway 6s ease-in-out infinite ${delay}s`,
  '@keyframes hangerSway': {
    '0%, 100%': { 
      transform: 'rotate(0deg)',
      opacity: 0.4
    },
    '50%': { 
      transform: 'rotate(5deg)',
      opacity: 0.7
    }
  }
}));

const HangerHook = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: '50%',
  transform: 'translateX(-50%)',
  width: '6px',
  height: '15px',
  background: theme.palette.primary.main + '60',
  borderRadius: '3px 3px 0 0',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '-4px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '4px',
    height: '4px',
    background: theme.palette.primary.main + '80',
    borderRadius: '50%',
  }
}));

const HangerBar = styled(Box)(({ theme, size }: { theme: any; size: number }) => ({
  position: 'absolute',
  bottom: 0,
  left: '50%',
  transform: 'translateX(-50%)',
  width: `${size * 0.8}px`,
  height: '3px',
  background: `linear-gradient(90deg, transparent, ${theme.palette.primary.main}60, transparent)`,
  borderRadius: '2px',
  '&::before': {
    content: '""',
    position: 'absolute',
    left: '15%',
    top: '-8px',
    width: '2px',
    height: '8px',
    background: theme.palette.primary.main + '50',
    transform: 'rotate(-20deg)',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    right: '15%',
    top: '-8px',
    width: '2px',
    height: '8px',
    background: theme.palette.primary.main + '50',
    transform: 'rotate(20deg)',
  }
}));

const ClothingItem = styled(Box)<{ 
  type: 'dress' | 'shirt' | 'jacket';
  color: string;
}>(({ theme, type, color }) => {
  const getClothingShape = () => {
    switch (type) {
      case 'dress':
        return {
          width: '20px',
          height: '35px',
          borderRadius: '10px 10px 0 20px',
          clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)',
        };
      case 'shirt':
        return {
          width: '25px',
          height: '20px',
          borderRadius: '8px 8px 0 0',
          clipPath: 'polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)',
        };
      case 'jacket':
        return {
          width: '28px',
          height: '25px',
          borderRadius: '10px 10px 2px 2px',
          clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)',
        };
      default:
        return {};
    }
  };

  return {
    position: 'absolute',
    bottom: '-25px',
    left: '50%',
    transform: 'translateX(-50%)',
    background: `linear-gradient(180deg, ${color}40, ${color}20)`,
    border: `1px solid ${color}30`,
    opacity: 0.6,
    ...getClothingShape(),
  };
});

interface FashionHangersProps {
  hangers: Array<{
    id: string;
    top: string;
    left?: string;
    right?: string;
    delay: number;
    size: number;
    clothingType: 'dress' | 'shirt' | 'jacket';
    clothingColor: string;
  }>;
}

const FashionHangers: React.FC<FashionHangersProps> = ({ hangers }) => {
  return (
    <>
      {hangers.map((hanger) => (
        <HangerContainer
          key={hanger.id}
          top={hanger.top}
          left={hanger.left}
          right={hanger.right}
          delay={hanger.delay}
          size={hanger.size}
        >
          <HangerHook />
          <HangerBar size={hanger.size} />
          <ClothingItem 
            type={hanger.clothingType} 
            color={hanger.clothingColor}
          />
        </HangerContainer>
      ))}
    </>
  );
};

export default FashionHangers;