export interface CaseType {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
}

export const caseTypes: CaseType[] = [
  {
    id: 'standard-black-silicone',
    name: 'Standard Black Silicone',
    description: 'Lightweight everyday silicone case with a clean black finish',
    price: 75,
    features: ['Standard silicone build', 'Slim profile', 'Comfortable grip', 'Daily protection']
  },
  {
    id: 'thick-black-silicone',
    name: 'Thick Black Silicone',
    description: 'Extra-thick silicone protection with stronger edge support',
    price: 75,
    features: ['Thicker silicone body', 'Improved impact absorption', 'Secure hand feel', 'Camera lip protection']
  },
  {
    id: 'open-camera-glossy-hard-plastic',
    name: 'Open Camera Glossy Hard Plastic',
    description: 'Glossy hard plastic case with open camera area design',
    price: 100,
    features: ['Glossy hard shell', 'Open camera cutout style', 'Smooth printed finish', 'Rigid back protection']
  },
  {
    id: 'wavy-thick-silicone',
    name: 'Wavy Thick Silicone',
    description: 'Wavy-edge thick silicone case for standout style and grip',
    price: 75,
    features: ['Wavy frame design', 'Thick silicone material', 'Enhanced side grip', 'Shock-resistant corners']
  }
];
