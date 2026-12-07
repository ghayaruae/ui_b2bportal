import React, { useContext, useEffect, useRef, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { ConfigContext } from "../../../Context/ConfigContext";
import { MagnifierContainer, MagnifierPreview, MagnifierZoom } from "@datobs/react-image-magnifiers";
import "react-image-gallery/styles/css/image-gallery.css";
import ImageGallery from "react-image-gallery";

import Slider from "react-slick";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
const PartImages = ({ ART_ID }) => {
  const [medias, setMedias] = useState([]);
  const [selectedImg, setSelectedImg] = useState(0);
  const [loadingMedia, setLoadingMedia] = useState(false);
  const { gdcURL } = useContext(ConfigContext);
  const [images, setimages] = useState([]);

  const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 5, // Show 5 thumbnails like in your screenshot
    slidesToSlide: 1, // Slide one at a time for smoother navigation
    partialVisibilityGutter: 30
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 3,
    slidesToSlide: 1,
    partialVisibilityGutter: 20
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 2,
    slidesToSlide: 1,
    partialVisibilityGutter: 10
  }
};

  useEffect(() => {
    GetPartMedias();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ART_ID]); // Fetch medias whenever ART_ID changes
  useEffect(() => {

  }, [selectedImg])
  const GetPartMedias = () => {
    setLoadingMedia(true);
    fetch(`${gdcURL}/Parts/GetPartMedias?lang=en&art_id=${ART_ID}&lang=en`)
      .then((res) => res.json())
      .then((data) => {

        var iRows = [];
        for (var i = 0; i < data.data.length; i++) {
          var row = data.data[i];
          if (row.ART_MEDIA_TYPE !== "URL" && row.ART_MEDIA_TYPE !== "PDF") {
            var obj = {
              original: `${gdcURL}/images/${row.ART_MEDIA_SOURCE}`,
              thumbnail: `${gdcURL}/images/${row.ART_MEDIA_SOURCE}`,
            }
            iRows.push(obj)
          }
        }
        setimages(iRows);
        const sortedMediaArray = data.data.sort((a, b) => {
          if (a.ART_MEDIA_TYPE === "URL" && b.ART_MEDIA_TYPE !== "URL") {
            return -1; // a should come before b
          } else if (a.ART_MEDIA_TYPE !== "URL" && b.ART_MEDIA_TYPE === "URL") {
            return 1; // b should come before a
          } else {
            return 0; // no change in order
          }
        });
        setMedias(sortedMediaArray);
        setLoadingMedia(false);


      })
      .catch((error) => {
        console.error("Error fetching media:", error);
        setLoadingMedia(false);
      });
  };

  const handleMediaClick = (index) => {
    setSelectedImg(index);
  };

  const getYouTubeThumbnail = (url) => {
    if (url && typeof url === 'string' && url.indexOf("youtube") !== -1) {
      const videoId = url.split("/").pop();
      const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
      return thumbnailUrl;
    } else {
      return "/assets/icons/360.png"; // Default or fallback image URL
    }
  };


  const thumbStyle = {
    border: "1px solid #CCC",
    padding: "10px",
    height: "100px",
    width: "100px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer" // Add cursor pointer for clickable effect
  };
  const Thumbnails = () => {
    
    return <div style={{ marginTop: "10px" }}>
      
      {medias && (
        <Carousel
          swipeable={true}
          draggable={false}
          showDots={true}
          responsive={responsive}
          infinite={false}
          autoPlaySpeed={1000}
          keyBoardControl={true}

          customTransition="all .5"
          transitionDuration={500}
          containerClass="carousel-container"
          removeArrowOnDeviceType={["tablet", "mobile"]}
          dotListClass="custom-dot-list-style"
        >
          {medias.map((img, index) => (
            <div
              key={`img-part-${index}`}
              style={thumbStyle}
              onClick={() => handleMediaClick(index)}
            >
              <img
                alt="Ghayar"
                src={
                  img.ART_MEDIA_TYPE === "JPEG" || img.ART_MEDIA_TYPE === "JPG" || img.ART_MEDIA_TYPE === "PNG"
                    ? `${gdcURL}/images/${img.ART_MEDIA_SOURCE}`
                    : getYouTubeThumbnail(img.ART_MEDIA_HIPPERLINK)
                }
                width={100}
              />
            </div>
          ))}
        </Carousel>
      )}
    </div>
  }
  const PictureFrame = () => {
    return <div style={{ minHeight: '300px' }} data-toggle="modal" data-target="#galleryModalLong" >
      {
        medias && medias.map((thumb, index) => {
          if (index === selectedImg) {

            if (thumb.ART_MEDIA_TYPE === "JPEG" || thumb.ART_MEDIA_TYPE === "JPG" || thumb.ART_MEDIA_TYPE === "PNG") {

              return <img key={`thumb-${index}`} alt="Ghayar" src={`${gdcURL}/images/${thumb.ART_MEDIA_SOURCE}`} style={{ height: "auto", width: "70%", margin: 'auto' }} />
            } else if (thumb.ART_MEDIA_TYPE === "URL") {
              return <embed src={thumb.ART_MEDIA_HIPPERLINK.replaceAll('http:', 'https:')} type="application/pdf" style={{ minHeight: '360px', height: "auto", width: "70%", margin: 'auto', float: 'none' }} />
            }
          }
        })
      }
    </div>
  }
  const galleryRef = useRef(null);

  const handleImageClick = () => {
    if (galleryRef.current) {
      galleryRef.current.fullScreen();
    }
  };
  // return images.length > 0?<ImageGallery ref={galleryRef} onClick={handleImageClick} originalHeight={400} items={images} showNav={false} showFullscreenButton={false} showPlayButton={false} />: <div></div>;
 var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };
  return (

    <div style={{ marginTop: '45px' }}>
      {loadingMedia && <p>Loading media...</p>}
      <PictureFrame />
      <Thumbnails />


      <div
        className="modal fade"
        id="galleryModalLong"
        tabIndex={-1}
        role="dialog"
        aria-labelledby="galleryModalLongTitle"
        aria-hidden="true"
      >
        <div
          className="modal-dialog modal-xl" // changed from modal-lg to modal-xl for bigger size
          role="document"
          style={{ maxWidth: '65%' }} // optional: more width control
        >
          <div className="modal-content">
            <div className="modal-header">
              <button
                type="button"
                className="close"
                data-dismiss="modal"
                aria-label="Close"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="modal-body">
              <div className="picture-frame-container" style={{ textAlign: 'center' }}>
                <div className="image-slider-container">
                  
                  <Slider {...settings}>
  {medias && medias.map((thumb, index) => (
    <div key={`thumb-${index}`} style={{width: '350px'}}>
      {(thumb.ART_MEDIA_TYPE === "JPEG" || thumb.ART_MEDIA_TYPE === "JPG" || thumb.ART_MEDIA_TYPE === "PNG") && (
        <img alt="Ghayar" src={`${gdcURL}/images/${thumb.ART_MEDIA_SOURCE}`} style={{ width: "auto" }} />
      )}
    </div>
  ))}
</Slider>

                </div>
              </div>

              <div
                className="thumbnails-container mt-3"
                style={{ height: '350px' }}
              >
                {medias && (
        <Carousel
          swipeable={true}
          draggable={false}
          showDots={true}
          responsive={responsive}
          infinite={false}
          autoPlaySpeed={1000}
          keyBoardControl={true}

          customTransition="all .5"
          transitionDuration={500}
          containerClass="carousel-container"
          removeArrowOnDeviceType={["tablet", "mobile"]}
          dotListClass="custom-dot-list-style"
        >
          {medias.map((img, index) => (
            <div
              key={`img-part-${index}`}
              style={thumbStyle}
              onClick={() => handleMediaClick(index)}
            >
              <img
                alt="Ghayar"
                src={
                  img.ART_MEDIA_TYPE === "JPEG" || img.ART_MEDIA_TYPE === "JPG" || img.ART_MEDIA_TYPE === "PNG"
                    ? `${gdcURL}/images/${img.ART_MEDIA_SOURCE}`
                    : getYouTubeThumbnail(img.ART_MEDIA_HIPPERLINK)
                }
                width={100}
              />
            </div>
          ))}
        </Carousel>
      )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartImages;
