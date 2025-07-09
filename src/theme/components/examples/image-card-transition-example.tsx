import React from 'react';
import { ImageCard } from '../card/card-image/card-image';

// Example of how to use the enhanced ImageCard with transition effects

export const ImageCardTransitionExample: React.FC = () => {
  const [currentImage, setCurrentImage] = React.useState(
    'https://example.com/image1.jpg'
  );

  const images = [
    'https://example.com/image1.jpg',
    'https://example.com/image2.jpg',
    'https://example.com/image3.jpg',
  ];

  const handleImageChange = (newImage: string) => {
    setCurrentImage(newImage);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Image Card with Transition Effects</h2>
      
      {/* Image Card with transition effects */}
      <div style={{ marginBottom: '2rem', maxWidth: '400px' }}>
        <ImageCard
          image={currentImage}
          imageText="Dynamic Image Card"
          altText="Example image with transitions"
          useSpinner={true} // Use the new spinner for better visual feedback
          delay={0}
        />
      </div>

      {/* Buttons to trigger image changes */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => handleImageChange(image)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              border: '1px solid #ccc',
              backgroundColor: currentImage === image ? '#0078d4' : '#fff',
              color: currentImage === image ? '#fff' : '#000',
              cursor: 'pointer',
            }}
          >
            Image {index + 1}
          </button>
        ))}
      </div>

      {/* Usage with existing ProgressBar */}
      <div style={{ marginTop: '3rem', maxWidth: '400px' }}>
        <h3>With Progress Bar (original)</h3>
        <ImageCard
          image={currentImage}
          imageText="With Progress Bar"
          altText="Example with progress bar loading"
          useSpinner={false} // Use the original progress bar
          delay={0.2}
        />
      </div>
    </div>
  );
};

export default ImageCardTransitionExample;
