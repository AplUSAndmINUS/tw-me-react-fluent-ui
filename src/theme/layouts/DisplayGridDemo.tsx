import React from 'react';

import { DisplayGrid, GridItem } from './DisplayGrid';
import { useAppTheme } from '../ThemeProvider';
import { useDeviceOrientation } from '../hooks/useMediaQuery';

export const DisplayGridDemo: React.FC = () => {
  const { theme } = useAppTheme();
  const orientation = useDeviceOrientation();

  const demoStyles = {
    container: {
      padding: theme.spacing.l,
      backgroundColor: theme.palette.neutralLight,
      borderRadius: theme.borderRadius.container.medium,
      boxShadow: theme.shadows.m,
    },
    item: {
      padding: theme.spacing.m,
      backgroundColor: theme.palette.themePrimary,
      color: theme.palette.white,
      borderRadius: theme.borderRadius.container.small,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100px',
      ...theme.typography.fonts.medium,
    },
    info: {
      padding: theme.spacing.m,
      backgroundColor: theme.palette.neutralQuaternary,
      borderRadius: theme.borderRadius.container.small,
      marginBottom: theme.spacing.m,
      ...theme.typography.fonts.small,
    },
  };

  return (
    <div style={demoStyles.container}>
      <div style={demoStyles.info}>Current Display Mode: {orientation}</div>

      {/* Basic Grid Layout */}
      <DisplayGrid
        columns={{
          portrait: 1,
          landscape: 12,
          square: 6,
          mobileLandscape: 8,
        }}
        gap={{
          portrait: theme.spacing.m,
          landscape: theme.spacing.l,
          square: theme.spacing.m,
          mobileLandscape: theme.spacing.m,
        }}
      >
        <GridItem
          span={{
            portrait: 1,
            landscape: 4,
            square: 3,
            mobileLandscape: 4,
          }}
        >
          <div style={demoStyles.item}>Item 1</div>
        </GridItem>
        <GridItem
          span={{
            portrait: 1,
            landscape: 8,
            square: 3,
            mobileLandscape: 4,
          }}
        >
          <div style={demoStyles.item}>Item 2</div>
        </GridItem>
      </DisplayGrid>

      {/* Three Column Layout */}
      <DisplayGrid
        columns={{
          portrait: 1,
          landscape: 12,
          square: 6,
          mobileLandscape: 8,
        }}
        gap={{
          portrait: theme.spacing.m,
          landscape: theme.spacing.l,
          square: theme.spacing.m,
          mobileLandscape: theme.spacing.m,
        }}
      >
        <GridItem
          span={{
            portrait: 1,
            landscape: 3,
            square: 2,
            mobileLandscape: 2,
          }}
        >
          <div style={demoStyles.item}>Sidebar</div>
        </GridItem>
        <GridItem
          span={{
            portrait: 1,
            landscape: 6,
            square: 3,
            mobileLandscape: 4,
          }}
        >
          <div style={demoStyles.item}>Main Content</div>
        </GridItem>
        <GridItem
          span={{
            portrait: 1,
            landscape: 3,
            square: 1,
            mobileLandscape: 2,
          }}
        >
          <div style={demoStyles.item}>Sidebar</div>
        </GridItem>
      </DisplayGrid>

      {/* Responsive Card Grid */}
      <DisplayGrid
        columns={{
          portrait: 1,
          landscape: 12,
          square: 6,
          mobileLandscape: 8,
        }}
        gap={{
          portrait: theme.spacing.m,
          landscape: theme.spacing.l,
          square: theme.spacing.m,
          mobileLandscape: theme.spacing.m,
        }}
      >
        {[1, 2, 3, 4].map((item) => (
          <GridItem
            key={item}
            span={{
              portrait: 1,
              landscape: 3,
              square: 3,
              mobileLandscape: 4,
            }}
          >
            <div style={demoStyles.item}>Card {item}</div>
          </GridItem>
        ))}
      </DisplayGrid>

      {/* Nested Grid Example */}
      <DisplayGrid
        columns={{
          portrait: 1,
          landscape: 12,
          square: 6,
          mobileLandscape: 8,
        }}
        gap={{
          portrait: theme.spacing.m,
          landscape: theme.spacing.l,
          square: theme.spacing.m,
          mobileLandscape: theme.spacing.m,
        }}
      >
        <GridItem
          span={{
            portrait: 1,
            landscape: 6,
            square: 3,
            mobileLandscape: 4,
          }}
        >
          <DisplayGrid
            columns={{
              portrait: 1,
              landscape: 6,
              square: 3,
              mobileLandscape: 4,
            }}
            gap={{
              portrait: theme.spacing.s,
              landscape: theme.spacing.s, 
              square: theme.spacing.s,
              mobileLandscape: theme.spacing.s
            }}
            nested
          >
            <GridItem
              span={{
                portrait: 1,
                landscape: 3,
                square: 2,
                mobileLandscape: 2,
              }}
            >
              <div style={demoStyles.item}>Nested 1</div>
            </GridItem>
            <GridItem
              span={{
                portrait: 1,
                landscape: 3,
                square: 1,
                mobileLandscape: 2,
              }}
            >
              <div style={demoStyles.item}>Nested 2</div>
            </GridItem>
          </DisplayGrid>
        </GridItem>
        <GridItem
          span={{
            portrait: 1,
            landscape: 6,
            square: 3,
            mobileLandscape: 4,
          }}
        >
          <div style={demoStyles.item}>Main Content</div>
        </GridItem>
      </DisplayGrid>
    </div>
  );
};
