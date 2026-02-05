
// Fix: Added React import to resolve the 'Cannot find namespace React' error when using React.ReactNode
import React from 'react';

export interface FeatureCardProps {
  title: string;
  description: string;
  image: string;
}

export interface CoreFeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface PricingTier {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  isPopular?: boolean;
}

export interface RoadmapItem {
  title: string;
  description: string;
  status: 'In Development' | 'Planned';
}
