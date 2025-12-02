import React from "react";
import { Checkbox as HeroCheckbox } from "@heroui/react";

export interface CheckboxProps {
  children?: React.ReactNode;
  isSelected?: boolean;
  defaultSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  className?: string;
  name?: string;
  value?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  children,
  isSelected,
  defaultSelected,
  onChange,
  disabled = false,
  size = "md",
  color = "primary",
  className,
  name,
  value,
}) => {
  return (
    <HeroCheckbox
      isSelected={isSelected}
      defaultSelected={defaultSelected}
      onValueChange={onChange}
      isDisabled={disabled}
      size={size}
      color={color}
      className={className}
      name={name}
      value={value}
    >
      {children}
    </HeroCheckbox>
  );
};
