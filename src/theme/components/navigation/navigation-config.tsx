import React from 'react';

import { FluentIcon } from '../fluent-icon/fluent-icon';
import { FluentIconProps } from '../fluent-icon/fluent-icon';
import { View } from '../../../store/store-specs/navigationStore';

export interface NavItem {
  label: string;
  path: string;
  view: View;
  icon: React.ReactElement<FluentIconProps>;
}

export const navItems: NavItem[] = [
  {
    label: 'home',
    path: '/',
    view: 'home',
    icon: <FluentIcon iconName='HomeSolid' />,
  },
  {
    label: 'about',
    path: '/about',
    view: 'about',
    icon: <FluentIcon iconName='TextDocumentShared' />,
  },
  {
    label: 'portfolio',
    path: '/portfolio',
    view: 'portfolio',
    icon: <FluentIcon iconName='FolderQuery' />,
  },
  {
    label: 'blog',
    path: '/blog',
    view: 'blog',
    icon: <FluentIcon iconName='TextDocumentShared' />,
  },
  {
    label: 'events',
    path: '/events',
    view: 'events',
    icon: <FluentIcon iconName='Calendar' />,
  },
  {
    label: 'contact',
    path: '/contact',
    view: 'contact',
    icon: <FluentIcon iconName='PublicContactCard' />,
  },
];
