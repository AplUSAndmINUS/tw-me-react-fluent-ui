import React from 'react';
import { SocialIcon } from '../models/model-socialicons';
import FacebookLogo from '../../assets/svgs/FacebookLogo';
import InstagramLogo from '../../assets/svgs/InstagramLogo';
import ThreadsLogo from '../../assets/svgs/ThreadsLogo';
import LinkedInLogo from '../../assets/svgs/LinkedInLogo';
import MicrosoftLogo from '../../assets/svgs/MicrosoftLogo';
import YouTubeLogo from '../../assets/svgs/YouTubeLogo';
import TiktokLogo from '../../assets/svgs/TiktokLogo';

export const getSocialIcons = (): SocialIcon[] => [
  {
    iconName: <FacebookLogo />,
    url: 'https://www.facebook.com/aplusandminus',
  },
  {
    iconName: <InstagramLogo />,
    url: 'https://www.instagram.com/aplusandminus',
  },
  {
    iconName: <ThreadsLogo />,
    url: 'https://www.threads.net/aplusandminus',
  },
  {
    iconName: <LinkedInLogo />,
    url: 'https://www.linkedin.com/in/terencewaters',
  },
  {
    iconName: <YouTubeLogo />,
    url: 'https://www.youtube.com/aplusandminus',
  },
  {
    iconName: <TiktokLogo />,
    url: 'https://www.tiktok.com/@aplusandminus',
  },
  {
    iconName: <MicrosoftLogo />,
    url: 'https://www.xbox.com/en-us/players/profile?player=aplusandminus',
  },
];
