import React from 'react';
import { mergeStyles } from '@fluentui/react';

interface FacebookIconProps {
  isDarkMode?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const FacebookIcon: React.FC<FacebookIconProps> = ({
  isDarkMode = false,
  className,
  style,
}) => {
  const rootClass = mergeStyles(
    {
      width: '24px',
      height: '24px',
    },
    className
  );

  return (
    <svg
      className={rootClass}
      style={style}
      aria-label='Facebook'
      viewBox='0 0 24 24'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z'
        fill={isDarkMode ? 'var(--darker-white)' : 'var(--light-black)'}
      />
      </svg>
  );
};

export default FacebookIcon;
