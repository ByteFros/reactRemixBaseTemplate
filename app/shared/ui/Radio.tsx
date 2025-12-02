import React from "react";
import { RadioGroup, Radio as HeroRadio } from "@heroui/react";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export interface RadioProps {
  label?: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  orientation?: "horizontal" | "vertical";
  className?: string;
  name?: string;
}

export const Radio: React.FC<RadioProps> = ({
  label,
  options,
  value,
  defaultValue,
  onChange,
  disabled = false,
  size = "md",
  color = "primary",
  orientation = "vertical",
  className,
  name,
}) => {
  return (
    <RadioGroup
      label={label}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onChange}
      isDisabled={disabled}
      size={size}
      color={color}
      orientation={orientation}
      className={className}
      name={name}
    >
      {options.map((option) => (
        <HeroRadio key={option.value} value={option.value} description={option.description}>
          {option.label}
        </HeroRadio>
      ))}
    </RadioGroup>
  );
};
