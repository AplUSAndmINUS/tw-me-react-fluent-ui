import { Typography } from '../../../theme/components/typography/typography';
import { useAppTheme } from '../../../theme/ThemeProvider';

const H1styles = ({
  className,
  text,
}: {
  className?: string;
  text: string;
}) => {
  const { theme } = useAppTheme();
  return (
    <Typography
      variant='h1'
      textAlign='center'
      fontSize='clamp(3rem, 4cqi, 5rem)'
      color={
        theme.isInverted ? theme.palette.white : theme.palette.themePrimary
      }
      textShadow={theme.typography.textShadows.textLight}
      marginBottom='clamp(1rem, 1cqi, 2rem)'
      className={className}
    >
      {text}
    </Typography>
  );
};

const H3styles = ({
  className,
  text,
  marginBottom,
  textBold,
}: {
  className?: string;
  text: string;
  marginBottom?: string;
  textBold?: boolean;
}) => {
  const { theme } = useAppTheme();
  return (
    <Typography
      variant='h3'
      textAlign='center'
      fontVariationSettings={textBold ? '"wght" 600, "wdth" 200, "slnt" 0' : '"wght" 300, "wdth" 200, "slnt" 0'}
      fontSize='clamp(1.5rem, 3cqi, 3rem)'
      color={theme.palette.neutralPrimary}
      className={className}
      marginBottom={marginBottom}
    >
      {text}
    </Typography>
  );
};

const H5styles = ({
  className,
  text,
  marginTop,
  marginBottom,
}: {
  className?: string;
  text: string;
  marginTop?: string;
  marginBottom?: string;
}) => {
  const { theme } = useAppTheme();
  return (
    <Typography
      variant='h5'
      textAlign='center'
      fontWeight='200'
      fontVariationSettings='"wght" 300, "wdth" 200, "slnt" 0'
      fontSize='clamp(1rem, 1.2cqi, 2rem)'
      color={theme.palette.neutralPrimary}
      className={className}
      marginTop={marginTop}
      marginBottom={marginBottom}
    >
      {text}
    </Typography>
  );
};

export { H1styles, H3styles, H5styles };
