import React from 'react';
import { Slider } from '@fluentui/react';

interface SliderProps {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}

export const FluentSlider: React.FC<SliderProps> = ({ label, min, max, step, value, onChange }) => {
  return (
    <Slider label={label} min={min} max={max} step={step} value={value} onChange={onChange} />
  );
};

export default FluentSlider;