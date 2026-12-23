const services = [
  { title: "Free shipping", detail: "On orders over $75" },
  { title: "Easy returns", detail: "30 days to decide" },
  { title: "Here to help", detail: "Real people, ready to assist" },
];

export default function Services() {
  return (
    <section className="services-section" aria-label="Shopping benefits">
      {services.map((service) => (
        <article className="service-item" key={service.title}>
          <h3>{service.title}</h3>
          <p>{service.detail}</p>
        </article>
      ))}
    </section>
  );
}