import React from 'react';

interface TypographyProps {
  children: React.ReactNode;
  variant:
    | 'p'
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'pre'
    | 'quote'
    | 'code'
    | 'blockquote'
    | 'label'
    | 'caption'
    | 'span';
  textAlign?: 'left' | 'center' | 'right';
  backgroundColor?: string;
  color?: string;
  fontFamily?: string;
  fontWeight?: string;
  fontWidth?: string;
  fontSize?: string;
  fontVariant?: string;
  lineHeight?: string;
  letterSpacing?: string;
  textShadow?: string;
  textTransform?: string;
  opacity?: number;
  transform?: string;
  animation?: string;
  animationDelay?: string;
  animationDuration?: string;
  animationTimingFunction?: string;
  animationDirection?: string;
  animationFillMode?: string;
  animationPlayState?: string;
  animationIterationCount?: string;
  animationName?: string;
  style?: React.CSSProperties;
}

export const Typography: React.FC<TypographyProps> = ({
  variant,
  children,
  textAlign,
  backgroundColor,
  color,
  fontFamily,
  fontWeight,
  fontWidth,
  fontSize,
  fontVariant,
  lineHeight,
  letterSpacing,
  textShadow,
  textTransform,
  opacity,
  transform,
  animation,
  animationDelay,
  animationDuration,
  animationTimingFunction,
  animationDirection,
  animationFillMode,
  animationPlayState,
  animationIterationCount,
  animationName,
  style,
}) => {
  const getTypographyStyles = (
    fontSize: string,
    fontWeight: string,
    fontWidth: string,
    fontFamily: string,
    fontVariant: string,
    lineHeight: string,
    letterSpacing: string,
    textShadow: string,
    textTransform: string,
    textAlign: string | undefined,
    opacity: number,
    backgroundColor: string,
    color: string,
    transform: string,
    animation: string,
    animationDelay: string,
    animationDuration: string,
    animationTimingFunction: string,
    animationDirection: string,
    animationFillMode: string,
    animationPlayState: string,
    animationIterationCount: string,
    animationName: string
  ) => {
    return {
      fontSize,
      fontWeight,
      fontWidth,
      fontFamily,
      fontVariant,
      lineHeight,
      letterSpacing,
      textShadow,
      textTransform,
      ...(textAlign ? { textAlign } : {}),
      opacity,
      backgroundColor,
      color,
      transform,
      animation,
      animationDelay,
      animationDuration,
      animationTimingFunction,
      animationDirection,
      animationFillMode,
      animationPlayState,
      animationIterationCount,
      animationName,
    };
  };

  const typographyStyle = {
    ...style,
    ...getTypographyStyles(
      fontSize || '',
      fontWeight || '',
      fontWidth || '',
      fontFamily || '',
      fontVariant || '',
      lineHeight || '',
      letterSpacing || '',
      textShadow || '',
      textTransform || '',
      textAlign,
      opacity ?? 1,
      backgroundColor || '',
      color || '',
      transform || '',
      animation || '',
      animationDelay || '',
      animationDuration || '',
      animationTimingFunction || '',
      animationDirection || '',
      animationFillMode || '',
      animationPlayState || '',
      animationIterationCount || '',
      animationName || ''
    ),
  };

  // List of allowed tags for safety (optional, but recommended)
  const allowedTags = [
    'p',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'pre',
    'blockquote',
    'code',
    'label',
    'caption',
    'span',
  ];

  // Fallback to 'p' if variant is not allowed
  const tag = allowedTags.includes(variant) ? variant : 'p';

  return React.createElement(tag, { style: typographyStyle }, children);
};

export default Typography;
