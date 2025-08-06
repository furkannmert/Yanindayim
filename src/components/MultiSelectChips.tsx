import React, { useState } from 'react';
import { Box, Chip, Typography, TextField, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledChip = styled(Chip)(({ theme }) => ({
  borderRadius: '24px',
  padding: '8px 4px',
  height: 'auto',
  transition: 'all 0.3s ease',
  border: '2px solid transparent',
  backgroundColor: 'rgba(255, 255, 255, 0.7)',
  backdropFilter: 'blur(10px)',
  '&:hover': {
    backgroundColor: theme.palette.primary.main + '20',
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 12px rgba(221, 160, 221, 0.3)',
  },
  '&.selected': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    borderColor: theme.palette.primary.dark,
    '&:hover': {
      backgroundColor: theme.palette.primary.dark,
    }
  },
  '& .MuiChip-label': {
    fontWeight: 500,
    fontSize: '0.875rem',
  }
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
    borderRadius: '16px',
    border: '1px solid rgba(221, 160, 221, 0.3)',
    transition: 'all 0.3s ease',
    '&:hover': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused': {
      borderColor: theme.palette.primary.main,
      boxShadow: `0 0 0 2px ${theme.palette.primary.main}20`,
    }
  }
}));

interface MultiSelectChipsProps {
  title: string;
  options: string[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  hasOtherOption?: boolean;
  otherValue?: string;
  onOtherChange?: (value: string) => void;
  placeholder?: string;
}

const MultiSelectChips: React.FC<MultiSelectChipsProps> = ({
  title,
  options,
  selectedValues,
  onChange,
  hasOtherOption = false,
  otherValue = '',
  onOtherChange,
  placeholder
}) => {
  const [showOtherInput, setShowOtherInput] = useState(false);

  const handleChipClick = (value: string) => {
    if (value === 'other') {
      setShowOtherInput(!showOtherInput);
      if (!showOtherInput) {
        onChange([...selectedValues, 'other']);
      } else {
        onChange(selectedValues.filter(v => v !== 'other'));
        onOtherChange?.('');
      }
      return;
    }

    const newValues = selectedValues.includes(value)
      ? selectedValues.filter(v => v !== value)
      : [...selectedValues, value];
    onChange(newValues);
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2, color: 'text.primary', fontWeight: 600 }}>
        {title}
      </Typography>
      <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 2 }}>
        {options.map((option) => (
          <StyledChip
            key={option}
            label={option}
            onClick={() => handleChipClick(option)}
            className={selectedValues.includes(option) ? 'selected' : ''}
            clickable
          />
        ))}
        {hasOtherOption && (
          <StyledChip
            label="Diğer"
            onClick={() => handleChipClick('other')}
            className={selectedValues.includes('other') ? 'selected' : ''}
            clickable
          />
        )}
      </Stack>
      {showOtherInput && hasOtherOption && (
        <StyledTextField
          fullWidth
          placeholder={placeholder || "Lütfen belirtin..."}
          value={otherValue}
          onChange={(e) => onOtherChange?.(e.target.value)}
          sx={{ mt: 1 }}
        />
      )}
    </Box>
  );
};

export default MultiSelectChips;