import {
  MapPin,
  Clock,
  CarFront,
  Bike,
  KeyRound,
  Truck,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Users,
  Star,
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";

import { Link } from "react-router-dom";
function Home() {
  const services = [
    {
      icon: <CarFront size={30} />,
      title: "Taxi Services",
      description:
        "Reliable and comfortable taxi rides for your everyday journeys.",
      tag: "Popular",
    },
    {
      icon: <Bike size={30} />,
      title: "Boda Boda",
      description:
        "Quick, affordable and convenient motorcycle transport.",
      tag: "Quick rides",
    },
    {
      icon: <KeyRound size={30} />,
      title: "Car Hire",
      description:
        "Hire a vehicle for personal trips, business and special occasions.",
      tag: "Flexible",
    },
    {
      icon: <Truck size={30} />,
      title: "Delivery Services",
      description:
        "Safe and timely transportation of parcels and goods.",
      tag: "Reliable",
    },
  ];

  const fares = [
    { route: "Mwingi Town", description: "Within town", price: "From KSh 200" },
    { route: "Mwingi – Nairobi", description: "Long distance", price: "From KSh 500" },
    { route: "Mwingi – Kitui", description: "Inter-town travel", price: "From KSh 300" },
    { route: "Custom Destination", description: "Other destinations", price: "Request a quote" },
  ];

  const benefits = [
    "Easy and convenient booking",
    "Reliable and professional drivers",
    "Comfortable and well-maintained vehicles",
    "Affordable and transparent pricing",
  ];

  return (
    <main className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            <span className="status-dot"></span>
            YOUR JOURNEY, OUR PRIORITY
          </span>

          <h1>
            Travel Smarter.
            <span> Arrive Better.</span>
          </h1>

          <p>
            Your trusted travel partner for taxi rides, boda boda,
            car hire and delivery services. Book your next journey
            with Mwingi Travels.
          </p>

          <div className="hero-actions">
            <Link to="/booking" className="btn-primary">
              Book a Ride <ArrowRight size={19} />
            </Link>

            <a href="#services" className="btn-outline">
              Explore Services
            </a>
          </div>

          <div className="hero-features">
            <div>
              <ShieldCheck size={20} />
              <span>Safe & Reliable</span>
            </div>
            <div>
              <Clock size={20} />
              <span>Timely Service</span>
            </div>
            <div>
              <Star size={20} />
              <span>Customer First</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-accent"></div>

          <div className="poster-frame">
            <img
              src="/mwingi travelers.jpeg"
              alt="Mwingi Travels transport services"
            />
          </div>

          <div className="visual-label">
            <span className="visual-label-icon">
              <CarFront size={25} />
            </span>
            <div>
              <strong>Ready when you are</strong>
              <small>Your journey starts here.</small>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK BOOKING STRIP */}
      <section className="quick-booking">
        <div className="quick-booking-text">
          <span>READY TO TRAVEL?</span>
          <h3>Book your next ride today.</h3>
        </div>

        <Link to="/booking" className="btn-primary">
          Book Now <ArrowRight size={18} />
        </Link>
      </section>

      {/* SERVICES SECTION */}
      <section className="section services-section" id="services">
        <div className="section-heading">
          <span className="section-tag">WHAT WE OFFER</span>
          <h2>Transport solutions for every journey</h2>
          <p>
            From quick town rides to long-distance travel,
            we've got your transportation needs covered.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-card-top">
                <div className="service-icon">{service.icon}</div>
                <span className="service-tag">{service.tag}</span>
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <Link
                to={`/booking?service=${encodeURIComponent(service.title)}#booking-form`}
                className="service-link"
              >
                Book Service <ArrowRight size={17} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FARE ESTIMATES SECTION */}
      <section className="section fares-section" id="fares">
        <div className="section-heading">
          <span className="section-tag">TRANSPARENT PRICING</span>
          <h2>Explore our estimated fares</h2>
          <p>
            Get an idea of your travel costs before booking.
            Final fares are confirmed based on your destination.
          </p>
        </div>

        <div className="fares-container">
          {fares.map((fare, index) => (
            <div className="fare-card" key={index}>
              <div className="fare-route">
                <span className="fare-icon">
                  <MapPin size={21} />
                </span>
                <div>
                  <h3>{fare.route}</h3>
                  <p>{fare.description}</p>
                </div>
              </div>

              <strong className="fare-price">{fare.price}</strong>
            </div>
          ))}
        </div>

        <p className="fare-note">
          <CheckCircle2 size={17} />
          Contact us for an accurate quotation and availability.
        </p>
      </section>

      {/* ABOUT SECTION */}
      <section className="section about-section" id="about">
        <div className="about-visual">
          <img
            src="/mwingi travelers.jpeg"
            alt="Mwingi Travels transport"
          />

          <div className="about-overlay">
            <Users size={24} />
            <div>
              <strong>Customer Focused</strong>
              <small>Every journey matters.</small>
            </div>
          </div>
        </div>

        <div className="about-content">
          <span className="section-tag">ABOUT MWINGI TRAVELS</span>

          <h2>Making every journey easier and more convenient.</h2>

          <p>
            Mwingi Travels is committed to providing convenient,
            dependable and affordable transportation solutions.
            Whether you need a quick ride, a vehicle for hire or
            delivery services, we are here to help you get there.
          </p>

          <div className="benefits-list">
            {benefits.map((benefit, index) => (
              <div key={index}>
                <CheckCircle2 size={19} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <Link to="/booking" className="btn-primary">
            Start Your Journey <ArrowRight size={18} />
          </Link>
                  </div>
      </section>

      
      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="contact-content">
          <span className="section-tag">GET IN TOUCH</span>

          <h2>Where would you like to go?</h2>

          <p>
            Have a question or need assistance with your booking?
            Get in touch with Mwingi Travels today. We're ready to help
            make your journey comfortable and convenient.
          </p>

          <div className="contact-details">

            <a href="tel:0740894482">
              <Phone size={20} />
              <div>
                <strong>Call Us</strong>
                <span>0740894482</span>
              </div>
            </a>

            <a href="https://wa.me/254740894482" target="_blank" rel="noreferrer">
              <MessageCircle size={20} />
              <div>
                <strong>WhatsApp</strong>
                <span>Chat with us</span>
              </div>
            </a>

            <a href="mailto:info@mwingitravels.com">
              <Mail size={20} />
              <div>
                <strong>Email Us</strong>
                <span>Send us an enquiry</span>
              </div>
            </a>

            <div>
              <MapPin size={20} />
              <div>
                <strong>Our Location</strong>
                <span>Mwingi, Kenya</span>
              </div>
            </div>

          </div>

          <Link to="/booking" className="btn-primary">
            Book Your Ride <ArrowRight size={18} />
          </Link>
        </div>
      </section>


    </main>
  );
}

export default Home;
