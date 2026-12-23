import { useState, useRef, forwardRef } from "react";
import HTMLFlipBook from "react-pageflip";
import "./Gallery.css";

import img1 from "/Users/neha.10674389/Desktop/Projects/MP_Site/photography/frontend/src/assets/TMT.png";
import img2 from "/Users/neha.10674389/Desktop/Projects/MP_Site/photography/frontend/src/assets/London.png";
import img3 from "/Users/neha.10674389/Desktop/Projects/MP_Site/photography/frontend/src/assets/chakra.png";

// Photography data
const items = [
  {
    id: 1,
    category: "Architecture",
    image: img1,
    place: "Tata Medical Centre",
    location: "Mumbai",
  },
  {
    id: 2,
    category: "Aerial",
    image: img2,
    place: "London Wonders",
    location: "London",
  },
  {
    id: 3,
    category: "Et Cetra",
    image: img3,
    place: "Chakra",
    location: "Mumbai",
  },
  {
    id: 4,
    category: "Architecture",
    image: img3,
    place: "Taj",
    location: "Agra",
  },
  {
    id: 5,
    category: "Aerial",
    image: img2,
    place: "Taj",
    location: "Agra",
  },
  {
    id: 6,
    category: "Et Cetra",
    image: img1,
    place: "Taj",
    location: "Agra",
  },
  {
    id: 7,
    category: "Architecture",
    image: img1,
    place: "Taj",
    location: "Agra",
  },
  {
    id: 8,
    category: "Aerial",
    image: img2,
    place: "Taj",
    location: "Agra",
  },
  {
    id: 9,
    category: "Et Cetra",
    image: img3,
    place: "Taj",
    location: "Agra",
  },
];

const categories = [
  "All",
  "Architecture",
  "Aerial",
  "Et Cetra",
];

// Individual sketchbook page
const BookPage = forwardRef(({ item, onImageClick }, ref) => {
  return (
    <div className="book-page" ref={ref}>
      <div className="book-page-inner">
        <img
          src={item.image}
          alt={item.place}
          className="book-image"
          onClick={() => onImageClick(item)}
        />

        <div className="book-caption">
          <h3>{item.place}</h3>
          <p>{item.location}</p>
        </div>
      </div>
    </div>
  );
});

BookPage.displayName = "BookPage";

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const [bookPage, setBookPage] = useState(0);
  const bookRef = useRef(null);
  const [canFlipNext, setCanFlipNext] = useState(true);
  const [canFlipPrev, setCanFlipPrev] = useState(false);
  

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter(
          (item) => item.category === activeCategory
        );

  

const nextPage = () => {
  const pageFlip=bookRef.current?.pageFlip();
  if(pageFlip)
  {pageFlip?.flipNext(); }
  else {
    console.warn("PageFlip instance not available");
  }
};

const previousPage = () => {
  const pageFlip = bookRef.current?.pageFlip();

  if (pageFlip) {
    pageFlip.flipPrev();
  } else {
    console.error("Flipbook is not initialized");
  }
};

const updateNavigation = () => {
  const pageFlip = bookRef.current?.pageFlip();

  if (!pageFlip) return;

  const currentPage = pageFlip.getCurrentPageIndex();
  const totalPages = pageFlip.getPageCount();

  setCanFlipPrev(currentPage > 0);

  setCanFlipNext(
    currentPage < totalPages - 2
  );
};
  

  return (
    <div className="gallery">
      <div className="g1">

        {/* Gallery Header */}
        <div className="port">PORTFOLIO</div>

        <h1>Gallery</h1>

        <p className="gallery-description">
          Explore moments captured through my lens.
        </p>

        {/* Animated Photography Book */}
        <section className="sketchbook-section">

          
          <div className="book-container">

            <button
              type="button"
              className="book-arrow"
              onClick={previousPage}
              disabled={!canFlipPrev}
              aria-label="Previous page"
            >
              &#8592;
            </button>

            <div className="flipbook-wrapper">
          <HTMLFlipBook
      ref={bookRef}
      width={540}
      height={470}
      size="fixed"
      showCover={false}
      drawShadow={true}
      flippingTime={1000}
      usePortrait={true}
      startPage={0}
      mobileScrollSupport={true}
      onInit={() => {
    updateNavigation();
  }}

  onFlip={(e) => {
    setBookPage(e.data);
    updateNavigation();
  }}
      className="photography-book"
    >
      {items.map((item) => (
        <BookPage
          key={item.id}
          item={item}
          onImageClick={setSelectedImage}
        />
      ))}
    </HTMLFlipBook>
              

            </div>

            <button
              type="button"
              className="book-arrow"
              onClick={nextPage}
              disabled={!canFlipNext}
              aria-label="Next page"
            >
              &#8594;
            </button>

          </div>

          <div className="book-page-indicator">
            PAGE {bookPage + 1} / {items.length}
          </div>

          <p className="book-hint">
            Click the arrows or swipe to turn pages
          </p>

        </section>

        {/* Complete Gallery */}
        {/* <section className="complete-gallery">

          <div className="collection-heading">
            <span>EXPLORE MORE</span>
            <h2>Complete Collection</h2>
          </div>

          {/* Category Filters */}
          {/* <div className="filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setActiveCategory(category)
                }
              >
                {category}
              </button>
            ))}
          </div> */}

          {/* Masonry Gallery */}
          {/* <div className="masonry">

            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="card"
                onClick={() => setSelectedImage(item)}
              >
                <div className="imgwrap">
                  <img
                    src={item.image}
                    alt={item.place}
                    className="card-image"
                    loading="lazy"
                  />
                </div>

                <div className="overlay">
                  <div className="overlay-content">
                    <h3>{item.place}</h3>
                    <p>{item.location}</p>
                    <span>Click to View</span>
                  </div>
                </div>

              </div>
            ))}

          </div> */}

        {/* </section> */}

        {/* Lightbox */}
        {/* {selectedImage && (
          <div
            className="lightbox"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="close-btn"
                onClick={() => setSelectedImage(null)}
              >
                ✕
              </button>

              <img
                src={selectedImage.image}
                alt={selectedImage.place}
              />

              <div className="lightbox-info">
                <h2>{selectedImage.place}</h2>
                <p>{selectedImage.location}</p>
              </div>
            </div>
          </div>
        )} */}

      </div>
    </div>
  );
};

export default Gallery;