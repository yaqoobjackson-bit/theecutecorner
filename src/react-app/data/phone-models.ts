export interface PhoneModel {
  id: string;
  brand: string;
  name: string;
  displayName: string;
  dimensions: {
    width: number;
    height: number;
  };
  cameraConfig: {
    type: 'triple' | 'dual' | 'single';
    layout: 'square' | 'vertical' | 'triangular';
    hasLidar?: boolean;
  };
  notchType: 'dynamic-island' | 'notch' | 'pill';
  color: string;
}

export const phoneModels: PhoneModel[] = [
  // iPhone models - Latest to Oldest
  {
    id: 'iphone-17-pro-max',
    brand: 'iPhone',
    name: 'iPhone 17 Pro Max',
    displayName: 'iPhone 17 Pro Max',
    dimensions: { width: 160.0, height: 347.0 },
    cameraConfig: { type: 'triple', layout: 'triangular', hasLidar: true },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-17-pro',
    brand: 'iPhone',
    name: 'iPhone 17 Pro',
    displayName: 'iPhone 17 Pro',
    dimensions: { width: 147.0, height: 320.0 },
    cameraConfig: { type: 'triple', layout: 'triangular', hasLidar: true },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-17-plus',
    brand: 'iPhone',
    name: 'iPhone 17 Plus',
    displayName: 'iPhone 17 Plus',
    dimensions: { width: 161.0, height: 347.0 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-17',
    brand: 'iPhone',
    name: 'iPhone 17',
    displayName: 'iPhone 17',
    dimensions: { width: 148.0, height: 321.0 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-16-pro-max',
    brand: 'iPhone',
    name: 'iPhone 16 Pro Max',
    displayName: 'iPhone 16 Pro Max',
    dimensions: { width: 163.0, height: 354.3 },
    cameraConfig: { type: 'triple', layout: 'triangular', hasLidar: true },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-16-pro',
    brand: 'iPhone',
    name: 'iPhone 16 Pro',
    displayName: 'iPhone 16 Pro',
    dimensions: { width: 149.6, height: 325.2 },
    cameraConfig: { type: 'triple', layout: 'triangular', hasLidar: true },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-16-plus',
    brand: 'iPhone',
    name: 'iPhone 16 Plus',
    displayName: 'iPhone 16 Plus',
    dimensions: { width: 160.9, height: 346.5 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-16',
    brand: 'iPhone',
    name: 'iPhone 16',
    displayName: 'iPhone 16',
    dimensions: { width: 147.6, height: 320.2 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-15-pro-max',
    brand: 'iPhone',
    name: 'iPhone 15 Pro Max',
    displayName: 'iPhone 15 Pro Max',
    dimensions: { width: 159.9, height: 346.6 },
    cameraConfig: { type: 'triple', layout: 'triangular', hasLidar: true },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-15-pro',
    brand: 'iPhone',
    name: 'iPhone 15 Pro',
    displayName: 'iPhone 15 Pro',
    dimensions: { width: 146.6, height: 319.5 },
    cameraConfig: { type: 'triple', layout: 'triangular', hasLidar: true },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-15-plus',
    brand: 'iPhone',
    name: 'iPhone 15 Plus',
    displayName: 'iPhone 15 Plus',
    dimensions: { width: 160.9, height: 346.5 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-15',
    brand: 'iPhone',
    name: 'iPhone 15',
    displayName: 'iPhone 15',
    dimensions: { width: 147.6, height: 320.2 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-14-pro-max',
    brand: 'iPhone',
    name: 'iPhone 14 Pro Max',
    displayName: 'iPhone 14 Pro Max',
    dimensions: { width: 160.7, height: 346.3 },
    cameraConfig: { type: 'triple', layout: 'triangular', hasLidar: true },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-14-pro',
    brand: 'iPhone',
    name: 'iPhone 14 Pro',
    displayName: 'iPhone 14 Pro',
    dimensions: { width: 147.5, height: 320.4 },
    cameraConfig: { type: 'triple', layout: 'triangular', hasLidar: true },
    notchType: 'dynamic-island',
    color: '#1f2937'
  },
  {
    id: 'iphone-14-plus',
    brand: 'iPhone',
    name: 'iPhone 14 Plus',
    displayName: 'iPhone 14 Plus',
    dimensions: { width: 160.8, height: 346.5 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-14',
    brand: 'iPhone',
    name: 'iPhone 14',
    displayName: 'iPhone 14',
    dimensions: { width: 146.7, height: 319.5 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-13-pro-max',
    brand: 'iPhone',
    name: 'iPhone 13 Pro Max',
    displayName: 'iPhone 13 Pro Max',
    dimensions: { width: 160.8, height: 346.3 },
    cameraConfig: { type: 'triple', layout: 'triangular', hasLidar: true },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-13-pro',
    brand: 'iPhone',
    name: 'iPhone 13 Pro',
    displayName: 'iPhone 13 Pro',
    dimensions: { width: 146.7, height: 319.5 },
    cameraConfig: { type: 'triple', layout: 'triangular', hasLidar: true },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-13',
    brand: 'iPhone',
    name: 'iPhone 13',
    displayName: 'iPhone 13',
    dimensions: { width: 146.7, height: 319.5 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-13-mini',
    brand: 'iPhone',
    name: 'iPhone 13 mini',
    displayName: 'iPhone 13 mini',
    dimensions: { width: 131.5, height: 285.5 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-12-pro-max',
    brand: 'iPhone',
    name: 'iPhone 12 Pro Max',
    displayName: 'iPhone 12 Pro Max',
    dimensions: { width: 160.8, height: 346.3 },
    cameraConfig: { type: 'triple', layout: 'square', hasLidar: true },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-12-pro',
    brand: 'iPhone',
    name: 'iPhone 12 Pro',
    displayName: 'iPhone 12 Pro',
    dimensions: { width: 146.7, height: 319.5 },
    cameraConfig: { type: 'triple', layout: 'square', hasLidar: true },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-12',
    brand: 'iPhone',
    name: 'iPhone 12',
    displayName: 'iPhone 12',
    dimensions: { width: 146.7, height: 319.5 },
    cameraConfig: { type: 'dual', layout: 'square', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-12-mini',
    brand: 'iPhone',
    name: 'iPhone 12 mini',
    displayName: 'iPhone 12 mini',
    dimensions: { width: 131.5, height: 285.5 },
    cameraConfig: { type: 'dual', layout: 'square', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-11-pro-max',
    brand: 'iPhone',
    name: 'iPhone 11 Pro Max',
    displayName: 'iPhone 11 Pro Max',
    dimensions: { width: 158.0, height: 343.0 },
    cameraConfig: { type: 'triple', layout: 'square', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-11-pro',
    brand: 'iPhone',
    name: 'iPhone 11 Pro',
    displayName: 'iPhone 11 Pro',
    dimensions: { width: 144.0, height: 313.0 },
    cameraConfig: { type: 'triple', layout: 'square', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-11',
    brand: 'iPhone',
    name: 'iPhone 11',
    displayName: 'iPhone 11',
    dimensions: { width: 150.9, height: 328.0 },
    cameraConfig: { type: 'dual', layout: 'square', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-xs-max',
    brand: 'iPhone',
    name: 'iPhone XS Max',
    displayName: 'iPhone XS Max',
    dimensions: { width: 157.5, height: 343.0 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-xs',
    brand: 'iPhone',
    name: 'iPhone XS',
    displayName: 'iPhone XS',
    dimensions: { width: 143.6, height: 312.0 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-xr',
    brand: 'iPhone',
    name: 'iPhone XR',
    displayName: 'iPhone XR',
    dimensions: { width: 150.9, height: 328.0 },
    cameraConfig: { type: 'single', layout: 'vertical', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  {
    id: 'iphone-x',
    brand: 'iPhone',
    name: 'iPhone X',
    displayName: 'iPhone X',
    dimensions: { width: 143.6, height: 312.0 },
    cameraConfig: { type: 'dual', layout: 'vertical', hasLidar: false },
    notchType: 'notch',
    color: '#1f2937'
  },
  // Samsung Galaxy S Series
  {
    id: 'galaxy-s24-ultra',
    brand: 'Samsung',
    name: 'Galaxy S24 Ultra',
    displayName: 'Galaxy S24 Ultra',
    dimensions: { width: 162.3, height: 352.8 },
    cameraConfig: { type: 'triple', layout: 'vertical', hasLidar: false },
    notchType: 'pill',
    color: '#1f2937'
  },
  {
    id: 'galaxy-s24-plus',
    brand: 'Samsung',
    name: 'Galaxy S24+',
    displayName: 'Galaxy S24+',
    dimensions: { width: 158.5, height: 344.4 },
    cameraConfig: { type: 'triple', layout: 'vertical', hasLidar: false },
    notchType: 'pill',
    color: '#1f2937'
  },
  {
    id: 'galaxy-s24',
    brand: 'Samsung',
    name: 'Galaxy S24',
    displayName: 'Galaxy S24',
    dimensions: { width: 147, height: 319.2 },
    cameraConfig: { type: 'triple', layout: 'vertical', hasLidar: false },
    notchType: 'pill',
    color: '#1f2937'
  },
  {
    id: 'galaxy-s23-ultra',
    brand: 'Samsung',
    name: 'Galaxy S23 Ultra',
    displayName: 'Galaxy S23 Ultra',
    dimensions: { width: 163.4, height: 356.1 },
    cameraConfig: { type: 'triple', layout: 'vertical', hasLidar: false },
    notchType: 'pill',
    color: '#1f2937'
  },
  {
    id: 'galaxy-s23-plus',
    brand: 'Samsung',
    name: 'Galaxy S23+',
    displayName: 'Galaxy S23+',
    dimensions: { width: 157.8, height: 343.4 },
    cameraConfig: { type: 'triple', layout: 'vertical', hasLidar: false },
    notchType: 'pill',
    color: '#1f2937'
  },
  {
    id: 'galaxy-s23',
    brand: 'Samsung',
    name: 'Galaxy S23',
    displayName: 'Galaxy S23',
    dimensions: { width: 146.3, height: 317.7 },
    cameraConfig: { type: 'triple', layout: 'vertical', hasLidar: false },
    notchType: 'pill',
    color: '#1f2937'
  },
  // Samsung Galaxy A Series
  {
    id: 'galaxy-a54',
    brand: 'Samsung',
    name: 'Galaxy A54',
    displayName: 'Galaxy A54',
    dimensions: { width: 158.2, height: 344.2 },
    cameraConfig: { type: 'triple', layout: 'vertical', hasLidar: false },
    notchType: 'pill',
    color: '#1f2937'
  },
  {
    id: 'galaxy-a34',
    brand: 'Samsung',
    name: 'Galaxy A34',
    displayName: 'Galaxy A34',
    dimensions: { width: 161.3, height: 350.1 },
    cameraConfig: { type: 'triple', layout: 'vertical', hasLidar: false },
    notchType: 'pill',
    color: '#1f2937'
  },
  {
    id: 'galaxy-a14',
    brand: 'Samsung',
    name: 'Galaxy A14',
    displayName: 'Galaxy A14',
    dimensions: { width: 167.7, height: 364.6 },
    cameraConfig: { type: 'triple', layout: 'vertical', hasLidar: false },
    notchType: 'pill',
    color: '#1f2937'
  }
];

export const phoneBrands = ['iPhone', 'Samsung'];
