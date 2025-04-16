import { Text, mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../ThemeProvider';
import { useIsMobile } from '../../../hooks/useMediaQuery';

interface ContentCardProps {
  date?: string;
  title?: string;
  onClick?: () => void;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  date,
  title,
  onClick,
}) => {
  const { fluentTheme } = useAppTheme();
  const isMobile = useIsMobile();

  const cardClass = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: fluentTheme.spacing.m,
    backgroundColor: fluentTheme.palette.white,
    borderRadius: fluentTheme.effects.roundedCorner2,
    boxShadow: fluentTheme.effects.elevation4,
    cursor: 'pointer',
    transition: 'box-shadow 0.3s ease',
    selectors: {
      '&:hover': {
        boxShadow: fluentTheme.effects.elevation8,
      },
    },
  });

  const titleClass = mergeStyles({
    fontSize: fluentTheme.fonts.xLarge.fontSize,
    fontWeight: fluentTheme.fonts.xLarge.fontWeight,
    color: fluentTheme.palette.neutralPrimary,
    textAlign: 'center',
    paddingTop: isMobile ? 0 : fluentTheme.spacing.s1,
    margin: 0,
  });

  const dateClass = mergeStyles({
    fontSize: fluentTheme.fonts.medium.fontSize,
    color: fluentTheme.palette.neutralSecondary,
    textAlign: 'center',
    margin: 0,
  });

  return (
    <div className={cardClass} onClick={onClick}>
      <Text className={titleClass}>{title || 'blog'}</Text>
      <Text className={dateClass}>
        {date || new Date().toLocaleDateString()}
      </Text>
    </div>
  );
};

export default ContentCard;
