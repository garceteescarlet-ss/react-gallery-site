// 🐉 Gallery page component
export default function Gallery() {
   // 🐉 random pictures
   // 
  const images = [
    'https://picsum.photos/id/10/400/300',
    'https://picsum.photos/id/20/400/300',
    'https://picsum.photos/id/30/400/300',
    
  ];

  return (
    <div>
      <h1>Gallery</h1>
      {/* 🐉 I map over the images and make an img for each one */}
      <div className="gallery">
        {images.map((image, index) => (
          <img key={index} src={image} alt={`Gallery ${index + 1}`} />
        ))}
      </div>
    </div>
  );
}