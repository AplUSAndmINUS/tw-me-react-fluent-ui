import { FluentButton } from '../button';
import { useDeviceOrientation } from '../../../hooks/useMediaQuery';

interface BookingsButtonProps {
  animateSubHeader?: boolean;
  willAnimate?: boolean; // Add this to indicate if animation will happen
}

export const BookingsButton = ({
  animateSubHeader,
  willAnimate,
}: BookingsButtonProps) => {
  const orientation = useDeviceOrientation();

  const bookingsButton = () => {
    const url =
      'https://outlook.office.com/owa/calendar/Bookings@terencewaters.com/bookings/';
    window.open(url, '_blank');
  };

  return (
    <FluentButton
      variant='primary'
      onClick={bookingsButton}
      style={{
        marginBottom: '0 !important',
        width:
          animateSubHeader || orientation === 'portrait' ? '100%' : '20dvw',
        fontSize: `${orientation === 'mobile-landscape'} ? theme.typography.fonts.h6.fontSize : theme.typography.fonts.h3.fontSize}`,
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
          fontSize: 'clamp(1.5rem, 3.7cqi, 1.875rem)',
        }),
        ...(orientation === 'landscape' || orientation === 'ultrawide') && {
          fontSize: 'clamp(1.75rem, 2.2cqi, 2rem)',
        },
        ...(orientation === 'mobile-landscape' && {
          fontSize: 'clamp(1.2rem, 3.2cqi, 1.5rem)',
        }),
      }}
    >
      Hire me!
    </FluentButton>
  );
};
