import { MapPin } from "lucide-react";

const places = [
  {
    id: 1,
    img: {
      src: "https://scrimba.com/links/travel-journal-japan-image-url",
      alt: "Mount Fuji",
    },
    title: "Mount Fuji",
    country: "Japan",
    googleMapsLink: "https://maps.app.goo.gl/6RLYZDuuuqJ7kNGZ9",
    dates: "12 Jan, 2025 - 24 Jan, 2025",
    text: "Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists.",
  },
  {
    id: 2,
    img: {
      src: "https://scrimba.com/links/travel-journal-australia-image-url",
      alt: "Sydney Opera House",
    },
    title: "Sydney Opera House",
    country: "Australia",
    googleMapsLink: "https://maps.app.goo.gl/Zr17SCrsJeCEKMd36",
    dates: "27 May, 2025 - 8 Jun, 2025",
    text: "The Sydney Opera House is a multi-venue performing arts centre in Sydney. Located on the banks of the Sydney Harbour, it is often regarded as one of the 20th century's most famous and distinctive buildings.",
  },
  {
    id: 3,
    img: {
      src: "https://scrimba.com/links/travel-journal-norway-image-url",
      alt: "Geirangerfjord",
    },
    title: "Geirangerfjord",
    country: "Norway",
    googleMapsLink: "https://maps.app.goo.gl/fhkJuBhmFDv47tiB7",
    dates: "01 Oct, 2025 - 18 Nov, 2025",
    text: "The Geiranger Fjord is a fjord in the Sunnmøre region of Møre og Romsdal county, Norway. It is located entirely in the Stranda Municipality.",
  },
];

const Entry = () => {
  return (
    <>
      {places.map((place) => (
        <div className="entry" key={place.id}>
          <article className="journal-entry">
            <div className="main-image-container">
              <img
                className="main-image"
                src={place.img.src}
                alt={place.img.alt}
              />
            </div>

            <div className="info-container">
              <span className="marker">
                <MapPin />
                <span className="country">{place.country}</span>
              </span>

              <a href={place.googleMapsLink} target="_blank" rel="noreferrer">
                view on google maps
              </a>

              <h2 className="entry-title">{place.title}</h2>
              <p className="trip-dates">{place.dates}</p>
              <p className="entry-text">{place.text}</p>
            </div>
          </article>
        </div>
      ))}
    </>
  );
};

export default Entry;
