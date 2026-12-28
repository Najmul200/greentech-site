import "./AboutUs.css";
import { useEffect, useState } from "react";

function ImageLink({ src, alt, loading }) {
  return <a className="about-image-link" href={src} target="_blank" rel="noreferrer" aria-label={`Open full image: ${alt}`}><img src={src} alt={alt} loading={loading} /></a>;
}

export default function AboutUs() {
  const [activeImage, setActiveImage] = useState(null);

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
<ImageLink src="/about/factory.jpg" alt="Chargers and aging test cabinets at the factory" />
</div>
<div>
<div className="tag">COMPANY PROFILE</div>
<h1>About Us</h1>
<h3>A GreenTech Solution</h3>
<hr />
<p>A GreenTech Solution is a professional, market-oriented electronic components company. We focus on the research and production of lead acid battery chargers, lead acid battery charging equipment, lithium battery chargers, lithium battery charging equipment, 12V chargers, controllers, converters and inverters.</p>
<p>Our factory is equipped with lean production lines, automatic SMT (patch) production, automatic high-speed insertion machines and a variety of precision testing equipment, including multi-station aging cabinets. A strong and effective manufacturing chain gives us a solid foundation for sustainable development.</p>
<p>We will continue to work hard to create a better future together with you!</p>
<div className="stats">
<div>
<b>MCU</b>Smart control</div>
<div>
<b>100%</b>Aging tested</div>
<div>
<b>24/7</b>WhatsApp support</div>
</div>
</div>
</section>
<section className="wrap">
<h2>Our products</h2>
<div className="grid three">
<figure className="">
<ImageLink src="/about/motors.jpg" alt="Motors" loading="lazy" />
<figcaption>Motors</figcaption>
</figure>
<figure className="">
<ImageLink src="/about/chargers.jpg" alt="Battery chargers" loading="lazy" />
<figcaption>Battery chargers</figcaption>
</figure>
<figure className="">
<ImageLink src="/about/expo.jpg" alt="Discussing lithium batteries at an expo" loading="lazy" />
<figcaption>Discussing lithium batteries at an expo</figcaption>
</figure>
</div>
<h2>From factory to shipment</h2>
<div className="grid two">
<figure className="">
<ImageLink src="/about/line.jpg" alt="Production line" loading="lazy" />
<figcaption>Production line</figcaption>
</figure>
<figure className="">
<ImageLink src="/about/loading.jpg" alt="Container loading" loading="lazy" />
<figcaption>Container loading</figcaption>
</figure>
</div>
<h2>Our China Factory</h2>
<figure className="china-factory-showcase">
<ImageLink src="/about/china-factory.png" alt="Hongjian Electronic China factory exterior, showroom and reception" loading="lazy" />
</figure>
<h2>Our partners and connections</h2>
<div className="grid three">
<figure className="">
<ImageLink src="/about/team.jpg" alt="At the Hongjian Electronic office" loading="lazy" />
<figcaption>At the Hongjian Electronic office</figcaption>
</figure>
<figure className="">
<ImageLink src="/about/team2.jpg" alt="With the Hongjian Electronic team" loading="lazy" />
<figcaption>With the Hongjian Electronic team</figcaption>
</figure>
<figure className="">
<ImageLink src="/about/partner.jpg" alt="Factory visit" loading="lazy" />
<figcaption>Factory visit</figcaption>
</figure>
</div>
<div className="grid two">
<figure className="">
<ImageLink src="/about/vehicles.jpg" alt="Electric three-wheelers ready for delivery" loading="lazy" />
<figcaption>Electric three-wheelers ready for delivery</figcaption>
</figure>
<figure className="">
<ImageLink src="/about/shanghai.jpg" alt="Visit to Shanghai" loading="lazy" />
<figcaption>Visit to Shanghai</figcaption>
</figure>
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
