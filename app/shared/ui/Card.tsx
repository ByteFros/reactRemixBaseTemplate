import React from "react";
import { Card as HeroCard, CardHeader, CardBody, CardFooter } from "@heroui/react";

export interface CardProps {
  title?: string;
  subtitle?: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  header?: React.ReactNode;
  className?: string;
  isHoverable?: boolean;
  isPressable?: boolean;
  isBlurred?: boolean;
  shadow?: "none" | "sm" | "md" | "lg";
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  description,
  children,
  footer,
  header,
  className,
  isHoverable = false,
  isPressable = false,
  isBlurred = false,
  shadow = "sm",
}) => {
  return (
    <HeroCard
      className={className}
      isHoverable={isHoverable}
      isPressable={isPressable}
      isBlurred={isBlurred}
      shadow={shadow}
    >
      {(header || title || subtitle) && (
        <CardHeader className="flex flex-col items-start px-4 pt-4 pb-0">
          {header ? (
            header
          ) : (
            <div className="flex flex-col gap-1 w-full">
              {title && <h4 className="text-lg font-semibold">{title}</h4>}
              {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
            </div>
          )}
        </CardHeader>
      )}

      <CardBody className="px-4 py-3">
        {description && <p className="text-gray-600">{description}</p>}
        {children}
      </CardBody>

      {footer && <CardFooter className="px-4 pb-4">{footer}</CardFooter>}
    </HeroCard>
  );
};
