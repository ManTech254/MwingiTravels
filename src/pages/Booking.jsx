
import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  Clock,
  User,
  Phone,
  Mail,
  CarFront,
  Bike,
  KeyRound,
  Truck,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const validServices = [
  "Taxi Services",
  "Boda Boda",
  "Car Hire",
  "Delivery Services",
];

function Booking() {
  const [searchParams] = useSearchParams();
  const selectedService = searchParams.get("service");

  const initialService = validServices.includes(selectedService)
    ? selectedService
    : "Taxi Services";

  const [formData, setFormData] = useState({
    service: initialService,
    pickup: "",
    destination: "",
    travelDate: "",
    travelTime: "",
    passengers: "1",
    fullName: "",
    phone: "",
    email: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // Update selected service when arriving from the homepage
  useEffect(() => {
    if (validServices.includes(selectedService)) {
      setFormData((prev) => ({
        ...prev,
        service: selectedService,
      }));
    }
  }, [selectedService]);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Booking Details:", formData);
  };

  const services = [
    { name: "Taxi Services", icon: <CarFront size={23} /> },
    { name: "Boda Boda", icon: <Bike size={23} /> },
    { name: "Car Hire", icon: <KeyRound size={23} /> },
    { name: "Delivery Services", icon: <Truck size={23} /> },
  ];

  return (
    <main className="booking-page">

      {/* BOOKING HEADER */}
      <section className="booking-header">
        <span className="section-tag">MWINGI TRAVELS</span>
        <h1>Book Your Journey</h1>
        <p>
          Tell us where you're going and we'll help you get there.
          Booking your next journey has never been easier.
        </p>

        <div className="booking-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Booking</span>
        </div>
      </section>

      {/* BOOKING CONTENT */}
      <div className="booking-container" id="booking-form">

        <div className="booking-form-wrapper">

          {submitted ? (
            <div className="booking-success">
              <CheckCircle2 size={65} />

              <h2>Booking Request Received!</h2>

              <p>
                Thank you for choosing Mwingi Travels.
                Your request has been recorded on this page.
                Please contact our team to confirm availability
                and your final fare.
              </p>

              <button
                className="btn-primary"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    service: "Taxi Services",
                    pickup: "",
                    destination: "",
                    travelDate: "",
                    travelTime: "",
                    passengers: "1",
                    fullName: "",
                    phone: "",
                    email: "",
                    notes: "",
                  });
                }}
              >
                Make Another Booking
              </button>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit}>

              <div className="form-heading">
                <h2>Booking Information</h2>
                <p>Fill in the details below to request your ride.</p>
              </div>

              {/* SERVICE SELECTION */}
              <div className="form-group">
                <label>Select a Service</label>

                <div className="service-selection">
                  {services.map((service) => (
                    <button
                      type="button"
                      key={service.name}
                      className={`booking-service ${
                        formData.service === service.name ? "active" : ""
                      }`}
                      onClick={() =>
                        setFormData({
                          ...formData,
                          service: service.name,
                        })
                      }
                    >
                      {service.icon}
                      <span>{service.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* JOURNEY DETAILS */}
              <div className="form-divider">
                <h3>Journey Details</h3>
              </div>

              <div className="form-grid">

                <div className="form-group">
                  <label>
                    <MapPin size={16} /> Pickup Location
                  </label>

                  <input
                    type="text"
                    name="pickup"
                    placeholder="Where should we pick you?"
                    value={formData.pickup}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <MapPin size={16} /> Destination
                  </label>

                  <input
                    type="text"
                    name="destination"
                    placeholder="Where are you going?"
                    value={formData.destination}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <CalendarDays size={16} /> Travel Date
                  </label>

                  <input
                    type="date"
                    name="travelDate"
                    min={new Date().toISOString().split("T")[0]}
                    value={formData.travelDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <Clock size={16} /> Travel Time
                  </label>

                  <input
                    type="time"
                    name="travelTime"
                    value={formData.travelTime}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <User size={16} /> Number of Passengers
                  </label>

                  <select
                    name="passengers"
                    value={formData.passengers}
                    onChange={handleChange}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                      <option key={number} value={number}>
                        {number} {number === 1 ? "Passenger" : "Passengers"}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* CUSTOMER DETAILS */}
              <div className="form-divider">
                <h3>Customer Information</h3>
              </div>

              <div className="form-grid">

                <div className="form-group">
                  <label>
                    <User size={16} /> Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <Phone size={16} /> Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="e.g. 0712345678"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label>
                    <Mail size={16} /> Email Address (Optional)
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group full-width">
                  <label>Additional Information (Optional)</label>

                  <textarea
                    name="notes"
                    rows="4"
                    placeholder="Any special requests or additional information?"
                    value={formData.notes}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <button type="submit" className="booking-submit">
                Submit Booking Request <ArrowRight size={19} />
              </button>

              <p className="booking-disclaimer">
                <ShieldCheck size={17} />
                Your booking details are used to process your request.
              </p>

            </form>
          )}

        </div>

        {/* BOOKING SIDEBAR */}
        <aside className="booking-sidebar">

          <div className="sidebar-card">
            <h3>Why Book With Us?</h3>

            <div className="sidebar-feature">
              <ShieldCheck size={23} />
              <div>
                <strong>Reliable Transport</strong>
                <p>Dependable services for your journeys.</p>
              </div>
            </div>

            <div className="sidebar-feature">
              <Clock size={23} />
              <div>
                <strong>Convenient Booking</strong>
                <p>Request your journey with ease.</p>
              </div>
            </div>

            <div className="sidebar-feature">
              <MapPin size={23} />
              <div>
                <strong>Flexible Destinations</strong>
                <p>Travel to your preferred destination.</p>
              </div>
            </div>
          </div>

          <div className="sidebar-help">
            <h3>Need Assistance?</h3>
            <p>
              Have questions about your booking?
              Our team is ready to assist you.
            </p>

            <Link to="/" className="sidebar-link">
              Back to Homepage <ArrowRight size={17} />
            </Link>
          </div>

        </aside>

      </div>
    </main>
  );
}

export default Booking;
