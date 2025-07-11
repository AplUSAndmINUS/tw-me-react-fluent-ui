interface IAboutContent {
  title: string;
  description: string;
  image: string;
}

interface IAboutPercentagePoint {
  name: string;
  percentage: number;
  description: string;
}

interface IAboutBulletPoint {
  name: string;
  description: string;
}

export type { IAboutContent, IAboutPercentagePoint, IAboutBulletPoint };
