import { useEffect, useRef } from 'react';

interface PhonePreviewProps {
  imageUrl: string | null;
  phoneModel: string;
  caseType: string;
}

export default function PhonePreview({ imageUrl, phoneModel, caseType }: PhonePreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 400;
    canvas.height = 600;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw phone outline
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 2;
    ctx.fillStyle = '#ffffff';
    
    // Phone body with rounded corners
    const phoneX = 50;
    const phoneY = 50;
    const phoneWidth = 300;
    const phoneHeight = 500;
    const radius = 30;

    ctx.beginPath();
    ctx.roundRect(phoneX, phoneY, phoneWidth, phoneHeight, radius);
    ctx.fill();
    ctx.stroke();

    // Draw camera notch (top)
    ctx.fillStyle = '#1f2937';
    ctx.beginPath();
    ctx.roundRect(phoneX + phoneWidth / 2 - 60, phoneY + 10, 120, 25, 12);
    ctx.fill();

    // Draw screen area
    const screenX = phoneX + 10;
    const screenY = phoneY + 45;
    const screenWidth = phoneWidth - 20;
    const screenHeight = phoneHeight - 55;

    // If there's an image, draw it
    if (imageUrl) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(screenX, screenY, screenWidth, screenHeight, 15);
        ctx.clip();
        
        // Calculate dimensions to cover the screen area
        const imgAspect = img.width / img.height;
        const screenAspect = screenWidth / screenHeight;
        
        let drawWidth, drawHeight, drawX, drawY;
        
        if (imgAspect > screenAspect) {
          // Image is wider
          drawHeight = screenHeight;
          drawWidth = drawHeight * imgAspect;
          drawX = screenX - (drawWidth - screenWidth) / 2;
          drawY = screenY;
        } else {
          // Image is taller
          drawWidth = screenWidth;
          drawHeight = drawWidth / imgAspect;
          drawX = screenX;
          drawY = screenY - (drawHeight - screenHeight) / 2;
        }
        
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
        ctx.restore();
        
        // Draw screen border
        ctx.strokeStyle = '#d1d5db';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(screenX, screenY, screenWidth, screenHeight, 15);
        ctx.stroke();
      };
      img.src = imageUrl;
    } else {
      // Draw placeholder
      ctx.fillStyle = '#f3f4f6';
      ctx.beginPath();
      ctx.roundRect(screenX, screenY, screenWidth, screenHeight, 15);
      ctx.fill();
      
      ctx.strokeStyle = '#d1d5db';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(screenX, screenY, screenWidth, screenHeight, 15);
      ctx.stroke();
      
      // Placeholder text
      ctx.fillStyle = '#9ca3af';
      ctx.font = '16px Inter';
      ctx.textAlign = 'center';
      ctx.fillText('Upload your image', canvas.width / 2, canvas.height / 2 - 10);
      ctx.fillText('to see preview', canvas.width / 2, canvas.height / 2 + 15);
    }

    // Draw case type indicator
    ctx.fillStyle = '#6366f1';
    ctx.font = 'bold 12px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(caseType.toUpperCase(), canvas.width / 2, phoneY + phoneHeight + 30);

  }, [imageUrl, phoneModel, caseType]);

  return (
    <div className="flex items-center justify-center">
      <canvas 
        ref={canvasRef} 
        className="max-w-full h-auto drop-shadow-2xl"
      />
    </div>
  );
}
