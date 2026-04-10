// functional component for Gallery page
function Gallery() {

  // array storing image URLs
  const images = [

    // image 1 (beach)
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",

    // image 2 (mountains)
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470",

    // image 3 (city/travel)
    "https://images.unsplash.com/photo-1493558103817-58b2924bce98",

    // image 4 (nature)
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",

    // image 5 (landscape)
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    
  ];

  // returning JSX (UI part)
  return (

    // main container for gallery page
    <div className="gallery-page">

      {/* heading */}
      <h1>Explore Travel Gallery </h1>

      {/* grid container for images */}
      <div className="gallery-grid">

        {/* map() → loops through images array */}
        {images.map((img, index) => (

          // each image card
          <div className="gallery-card" key={index}>

            {/* display image */}
            <img src={img} alt="travel" />

          </div>
        ))}

      </div>
    </div>
  );
}

// exporting Gallery component
export default Gallery;