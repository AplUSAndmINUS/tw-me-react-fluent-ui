import React from 'react';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { useLayoutConfig } from '../theme/hooks/useLayoutConfig';
import { createTheme } from '@fluentui/react';

// Mock theme for testing
const mockTheme = {
  ...createTheme(),
  spacing: {
    s2: '0.125rem',
    s1: '0.25rem',
    m: '1rem',
    l1: '1.25rem',
    l2: '2rem',
    none: '0',
    xxs: '0.25rem',
    xs: '0.5rem',
    s: '0.75rem',
    l: '1.5rem',
    xl: '2rem',
    xxl: '2.5rem',
    xxxl: '3rem',
    xxxxl: '4rem',
    menuButton: '0.5rem 1rem 0 0',
  },
  semanticColors: {
    bodyBackground: '#ffffff',
    bodyDivider: '#e1e1e1',
  },
};

// Test component that uses useLayoutConfig
const TestLayoutConfig: React.FC<{
  orientation: any;
  isHomePage: boolean;
  backgroundImage: 'one' | 'two';
  isXLScreen: boolean;
  nested: boolean;
  layoutPreference: 'left-handed' | 'right-handed';
}> = ({ orientation, isHomePage, backgroundImage, isXLScreen, nested, layoutPreference }) => {
  const config = useLayoutConfig(
    orientation,
    isHomePage,
    backgroundImage,
    isXLScreen,
    nested,
    mockTheme as any,
    layoutPreference
  );
  
  return (
    <div data-testid="layout-container" style={config.containerStyle}>
      <div data-testid="grid-columns" data-columns={config.gridTemplateColumns}>
        Test Layout
      </div>
    </div>
  );
};

describe('High Resolution Layout Constraints', () => {
  test('applies max-width constraint on large desktop screens in landscape', () => {
    const { getByTestId } = render(
      <BrowserRouter>
        <TestLayoutConfig
          orientation="landscape"
          isHomePage={false}
          backgroundImage="one"
          isXLScreen={true}
          nested={false}
          layoutPreference="right-handed"
        />
      </BrowserRouter>
    );
    
    const container = getByTestId('layout-container');
    const style = window.getComputedStyle(container);
    
    // Should have max-width constraint for high-resolution screens
    expect(container.style.maxWidth).toBe('1600px');
    expect(container.style.margin).toBe('0 auto');
  });

  test('applies max-width constraint on ultrawide screens', () => {
    const { getByTestId } = render(
      <BrowserRouter>
        <TestLayoutConfig
          orientation="ultrawide"
          isHomePage={false}
          backgroundImage="one"
          isXLScreen={true}
          nested={false}
          layoutPreference="right-handed"
        />
      </BrowserRouter>
    );
    
    const container = getByTestId('layout-container');
    
    // Should have max-width constraint for high-resolution screens
    expect(container.style.maxWidth).toBe('1600px');
    expect(container.style.margin).toBe('0 auto');
  });

  test('does not apply max-width constraint on smaller screens', () => {
    const { getByTestId } = render(
      <BrowserRouter>
        <TestLayoutConfig
          orientation="landscape"
          isHomePage={false}
          backgroundImage="one"
          isXLScreen={false}
          nested={false}
          layoutPreference="right-handed"
        />
      </BrowserRouter>
    );
    
    const container = getByTestId('layout-container');
    
    // Should not have max-width constraint for smaller screens
    expect(container.style.maxWidth).toBe('100%');
    expect(container.style.margin).toBe('');
  });

  test('does not apply max-width constraint for portrait orientation', () => {
    const { getByTestId } = render(
      <BrowserRouter>
        <TestLayoutConfig
          orientation="portrait"
          isHomePage={false}
          backgroundImage="one"
          isXLScreen={true}
          nested={false}
          layoutPreference="right-handed"
        />
      </BrowserRouter>
    );
    
    const container = getByTestId('layout-container');
    
    // Should not apply max-width for portrait orientation even on large screens
    expect(container.style.maxWidth).toBe('100%');
    expect(container.style.margin).toBe('');
  });

  test('respects nested flag and does not apply constraints', () => {
    const { getByTestId } = render(
      <BrowserRouter>
        <TestLayoutConfig
          orientation="landscape"
          isHomePage={false}
          backgroundImage="one"
          isXLScreen={true}
          nested={true}
          layoutPreference="right-handed"
        />
      </BrowserRouter>
    );
    
    const container = getByTestId('layout-container');
    
    // Nested layouts should not have the constraints
    expect(container.style.maxWidth).toBe('100%');
  });

  test('maintains existing behavior for home page', () => {
    const { getByTestId } = render(
      <BrowserRouter>
        <TestLayoutConfig
          orientation="landscape"
          isHomePage={true}
          backgroundImage="one"
          isXLScreen={true}
          nested={false}
          layoutPreference="right-handed"
        />
      </BrowserRouter>
    );
    
    const container = getByTestId('layout-container');
    
    // Home page should still apply constraints for elegance
    expect(container.style.maxWidth).toBe('1600px');
    expect(container.style.margin).toBe('0 auto');
  });
});