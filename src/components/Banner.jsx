import { Carousel } from "react-bootstrap";

function Banner() {
  const slides = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1600&q=80",
      title: "Louis Vuitton Collection 2026",
      description: "Discover luxury fashion and elegant styles for 2026.",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80",
      title: "Luxury Summer Sale Up To 50%",
      description: "Enjoy special offers on premium fashion items.",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80",
      title: "New Louis Vuitton Arrivals",
      description: "Explore our newest luxury clothing collection.",
    },
  ];

  return (
    <section id="home">
      <Carousel controls indicators interval={2500} pause="hover">
        {slides.map((slide) => (
          <Carousel.Item key={slide.id}>
            <img
              className="d-block w-100 banner-img"
              src={slide.image}
              alt={slide.title}
            />

            <Carousel.Caption className="banner-caption">
              <h1>{slide.title}</h1>
              <p>{slide.description}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  );
}

export default Banner;
