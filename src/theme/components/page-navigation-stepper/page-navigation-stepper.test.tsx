import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import '@testing-library/jest-dom';

import PageNavigationStepper from '../page-navigation-stepper';
import { useAppTheme } from '../../../hooks/useAppTheme';

// Mock the hooks and dependencies
jest.mock('../../../hooks/useAppTheme');
jest.mock('../animations/fade-animations', () => ({
  FadeIn: ({ children }: { children: React.ReactNode }) => <div data-testid="fade-in">{children}</div>,
}));
jest.mock('../fluent-icon/fluent-icon', () => ({
  FluentIcon: ({ iconName }: { iconName: string }) => <div data-testid="fluent-icon">{iconName}</div>,
}));
jest.mock('../typography/typography', () => ({
  Typography: ({ children }: { children: React.ReactNode }) => <div data-testid="typography">{children}</div>,
}));

const mockUseAppTheme = useAppTheme as jest.MockedFunction<typeof useAppTheme>;

describe('PageNavigationStepper', () => {
  beforeEach(() => {
    mockUseAppTheme.mockReturnValue({
      theme: {
        palette: {
          neutralPrimary: '#000',
          themePrimary: '#0078d4',
        },
      },
    } as any);

    // Mock window scroll properties
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      writable: true,
      value: 2000,
    });
    Object.defineProperty(document.documentElement, 'scrollTop', {
      writable: true,
      value: 1800, // Near bottom
    });
    Object.defineProperty(document.documentElement, 'clientHeight', {
      writable: true,
      value: 800,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing on home page', () => {
    render(
      <BrowserRouter>
        <PageNavigationStepper />
      </BrowserRouter>
    );

    // Component should render the fade-in wrapper
    expect(screen.getByTestId('fade-in')).toBeInTheDocument();
  });

  it('does not render on excluded pages', () => {
    // Mock location to be contact-me page
    const mockLocation = { pathname: '/contact-me' };
    jest.doMock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useLocation: () => mockLocation,
    }));

    render(
      <BrowserRouter>
        <PageNavigationStepper />
      </BrowserRouter>
    );

    // Should not render the stepper content when on excluded page
    expect(screen.queryByTestId('typography')).not.toBeInTheDocument();
  });

  it('shows chevron down icon', () => {
    render(
      <BrowserRouter>
        <PageNavigationStepper />
      </BrowserRouter>
    );

    expect(screen.getByText('ChevronDown')).toBeInTheDocument();
  });
});