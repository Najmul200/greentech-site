import "./AboutUs.css";
import { useEffect, useState } from "react";
import { useSiteContent } from '../data/SiteContentContext';

function ImageLink({ src, alt, loading }) {
  return <a className="about-image-link" href={src} target="_blank" rel="noreferrer" aria-label={`Open full image: ${alt}`}><img src={src} alt={alt} loading={loading} /></a>;
}

export default function AboutUs() {
  const { about } = useSiteContent();
  const [activeImage, setActiveImage] = useState(null);
  const photo = (section) => about.photos.find((item) => item.section === section);
  const photos = (section) => about.photos.filter((item) => item.section === section);
  const figure = (item) => item && <figure key={item.src}><ImageLink src={item.src} alt={item.alt} loading="lazy" />{item.caption && <figcaption>{item.caption}</figcaption>}</figure>;

  useEffect(() => {
    if (!activeImage) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActiveImage(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeImage]);

  return (
    <div className="aboutus" onClick={(event) => {
      const image = event.target.closest("img");
      if (image && !image.closest(".about-image-lightbox")) {
        event.preventDefault();
        setActiveImage({ src: image.currentSrc || image.src, alt: image.alt });
      }
    }}>
<section className="about">
<div className="photo">
{photo('hero') && <ImageLink src={photo('hero').src} alt={photo('hero').alt} />}
</div>
<div>
<div className="tag">COMPANY PROFILE</div>
<h1>About Us</h1>
<h3>{about.heading}</h3>
<hr />
{about.paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph}`}>{paragraph}</p>)}
<div className="stats">
{about.stats.map(([value, label], index) => <div key={`${index}-${value}`}><b>{value}</b>{label}</div>)}
</div>
</div>
</section>
<section className="wrap">
<h2>Our products</h2>
<div className="grid three">
{photos('products').map(figure)}
</div>
<h2>From factory to shipment</h2>
<div className="grid two">
{photos('factory').map(figure)}
</div>
<h2>Our China Factory</h2>
<figure className="china-factory-showcase">
{photo('china') && <ImageLink src={photo('china').src} alt={photo('china').alt} loading="lazy" />}
</figure>
<h2>Our partners and connections</h2>
<div className="grid three">
{photos('partners').map(figure)}
</div>
<div className="grid two">
{photos('partners2').map(figure)}
</div>
</section>
      {activeImage && (
        <div className="about-image-lightbox" role="presentation" onClick={() => setActiveImage(null)}>
          <button type="button" className="about-image-lightbox-close" aria-label="Close image" onClick={() => setActiveImage(null)}>&times;</button>
          <img src={activeImage.src} alt={activeImage.alt} onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
