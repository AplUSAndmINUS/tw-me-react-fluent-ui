import { FluentButton } from '../button';
import { useDeviceOrientation } from '../../../hooks/useMediaQuery';
import { useAppTheme } from '../../../hooks/useAppTheme';

interface BookingsButtonProps {
  animateSubHeader?: boolean;
  isContactMePage?: boolean;
  willAnimate?: boolean; // Add this to indicate if animation will happen
}

export const BookingsButton = ({
  animateSubHeader,
  willAnimate,
  isContactMePage = false,
}: BookingsButtonProps) => {
  const orientation = useDeviceOrientation();

  const bookingsButton = () => {
    const url =
      'https://outlook.office.com/owa/calendar/Bookings@terencewaters.com/bookings/';
    window.open(url, '_blank');
  };
  const { theme } = useAppTheme();

  return (
    <FluentButton
      variant='primary'
      onClick={bookingsButton}
      style={{
        marginTop: orientation === 'portrait' ? '0' : '1rem',
        marginBottom: isContactMePage ? '2rem !important' : '0 !important',
        padding: orientation === 'portrait' ? '16px 24px' : '12px 16px',
        minHeight: orientation === 'portrait' ? '40px' : undefined,
        minWidth: '250px',
        maxWidth: '500px',
        width:
          animateSubHeader || orientation === 'portrait' ? '100%' : '20dvw',
        fontSize: `${
          orientation === 'mobile-landscape'
            ? theme.typography.fonts.h6.fontSize
            : theme.typography.fonts.h4.fontSize
        }`,
        fontWeight: '600', // Slightly bolder for better emphasis
        boxShadow: '0 4px 8px rgba(0,0,0,0.12)', // Enhanced shadow for better visibility
        ...(willAnimate &&
          !animateSubHeader && {
            opacity: 0,
            transform: 'translateY(20px)',
          }),
        ...(animateSubHeader === true && {
          opacity: 0,
          transform: 'translateY(20px)',
          animation: 'slideInUp 0.4s ease-in-out forwards',
          animationDelay: '1.5s',
        }),
        ...(animateSubHeader === false &&
          !willAnimate && {
            opacity: 1,
            transform: 'translateY(0)',
          }),
        ...(animateSubHeader === undefined &&
          !willAnimate && {
            opacity: 1,
            transform: 'translateY(0)',
          }),
        ...(orientation === 'portrait' && {
          fontSize: 'clamp(1.2rem, 3.2cqi, 1.8rem)',
        }),
        ...(orientation === 'square' && {
          fontSize: 'clamp(1.25rem, 3.7cqi, 1.3rem)',
        }),
        ...((orientation === 'landscape' || orientation === 'ultrawide') && {
          fontSize: 'clamp(1.25rem, 2.2cqi, 1.5rem)',
        }),
        ...(orientation === 'mobile-landscape' && {
          fontSize: 'clamp(1.2rem, 3.2cqi, 1.5rem)',
        }),
      }}
    >
      Book a free consultation
    </FluentButton>
  );
};
