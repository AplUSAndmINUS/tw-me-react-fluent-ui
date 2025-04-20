import React from 'react';
import { Icon } from '@fluentui/react';

interface SocialIconProps {
    iconName: string;
    url: string;
    tooltip?: string;
}

export const SocialIcon: React.FC<SocialIconProps> = ({ iconName, url, tooltip }) => {
    return (
        <a href={url} target="_blank" rel="noopener noreferrer">
            <Icon iconName={iconName} />
        </a>
    );
};

export default SocialIcon;