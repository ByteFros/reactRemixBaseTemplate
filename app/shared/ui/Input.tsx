import React from "react";
import { Input as HeroInput } from "@heroui/react";

export interface InputProps {
  type?: "text" | "email" | "password" | "number" | "tel" | "url" | "search";
  label?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClear?: () => void;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  isInvalid?: boolean;
  errorMessage?: string;
  description?: string;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "flat" | "bordered" | "faded" | "underlined";
  color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger";
  fullWidth?: boolean;
  className?: string;
  name?: string;
}

export const Input: React.FC<InputProps> = ({
  type = "text",
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  onClear,
  disabled = false,
  readOnly = false,
  required = false,
  isInvalid = false,
  errorMessage,
  description,
  startContent,
  endContent,
  size = "md",
  variant = "bordered",
  color = "default",
  fullWidth = true,
  className,
  name,
}) => {
  return (
    <HeroInput
      type={type}
      label={label}
      placeholder={placeholder}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onClear={onClear}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      isInvalid={isInvalid}
      errorMessage={errorMessage}
      description={description}
      startContent={startContent}
      endContent={endContent}
      size={size}
      variant={variant}
      color={color}
      fullWidth={fullWidth}
      className={className}
      name={name}
      isClearable={onClear !== undefined}
    />
  );
};
