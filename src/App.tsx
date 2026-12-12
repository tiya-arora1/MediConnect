
import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Heart,
  Menu,
  Search,
  ShieldCheck,
  Stethoscope,
  X,
} from "lucide-react";
import "./App.css";

type Doctor = {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  rating: string;
  fee: number;
  image: string;
  availability: string;
  qualification?: string;
  about?: string;
  languages?: string;
};

const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Olivia Bennett",
    specialty: "Cardiologist",
    experience: "12 years experience",
    rating: "4.9",
    fee: 80,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700",
    availability: "Today, 10:30 AM",
    qualification: "MBBS, MD - Cardiology",
    about: "Dr. Olivia Bennett focuses on heart health, preventive cardiology and helping patients maintain a healthier lifestyle.",
    languages: "English",
  },
  {
    id: 2,
    name: "Dr. Ethan Carter",
    specialty: "Dermatologist",
    experience: "9 years experience",
    rating: "4.8",
    fee: 65,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700",
    availability: "Today, 12:00 PM",
    qualification: "MBBS, MD - Dermatology",
    about: "Dr. Ethan specialises in skin health, dermatological consultations and personalised skincare guidance.",
    languages: "English",
  },
  {
    id: 3,
    name: "Dr. Sophia Williams",
    specialty: "Neurologist",
    experience: "15 years experience",
    rating: "5.0",
    fee: 100,
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=700",
    availability: "Tomorrow, 9:00 AM",
    qualification: "MBBS, MD - Neurology",
    about: "Dr. Sophia focuses on neurological health and patient-centred consultations.",
    languages: "English",
  },
  {
    id: 4,
    name: "Dr. Noah Mitchell",
    specialty: "Pediatrician",
    experience: "8 years experience",
    rating: "4.9",
    fee: 60,
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=700",
    availability: "Today, 3:30 PM",
    qualification: "MBBS, MD - Pediatrics",
    about: "Dr. Noah provides child-focused healthcare consultations and preventive care guidance.",
    languages: "English",
  },
  {
    id: 5,
    name: "Dr. Aisha Sharma",
    specialty: "General Physician",
    experience: "11 years experience",
    rating: "4.9",
    fee: 50,
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=700",
    availability: "Tomorrow, 10:00 AM",
    qualification: "MBBS, MD - General Medicine",
    about: "Dr. Aisha focuses on preventive healthcare, routine consultations and helping patients manage their overall wellbeing.",
    languages: "English, Hindi",
  },
  {
    id: 6,
    name: "Dr. Ryan Anderson",
    specialty: "Orthopedic",
    experience: "13 years experience",
    rating: "4.8",
    fee: 90,
    image: "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?w=700",
    availability: "Today, 4:00 PM",
    qualification: "MBBS, MS - Orthopaedics",
    about: "Dr. Ryan specialises in musculoskeletal health, joint concerns and orthopaedic consultations.",
    languages: "English",
  },
  {
    id: 7,
    name: "Dr. Isabella Thomas",
    specialty: "Gynecologist",
    experience: "10 years experience",
    rating: "4.9",
    fee: 75,
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=700",
    availability: "Tomorrow, 11:30 AM",
    qualification: "MBBS, MS - Obstetrics and Gynaecology",
    about: "Dr. Isabella provides women's healthcare consultations with an emphasis on attentive and compassionate care.",
    languages: "English, Hindi",
  },
  {
    id: 8,
    name: "Dr. Lucas Martin",
    specialty: "Ophthalmologist",
    experience: "7 years experience",
    rating: "4.7",
    fee: 60,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700",
    availability: "Today, 2:30 PM",
    qualification: "MBBS, MS - Ophthalmology",
    about: "Dr. Lucas focuses on eye health consultations, vision assessments and general ophthalmic care.",
    languages: "English",
  },
];

const specialties = [
  { name: "Cardiology", icon: Heart, count: "120+ doctors", filter: "Cardiologist" },
  { name: "Dermatology", icon: Heart, count: "85+ doctors", filter: "Dermatologist" },
  { name: "Neurology", icon: Stethoscope, count: "60+ doctors", filter: "Neurologist" },
  { name: "Pediatrics", icon: ShieldCheck, count: "95+ doctors", filter: "Pediatrician" },
  { name: "General Medicine", icon: Stethoscope, count: "70+ doctors", filter: "General Physician" },
  { name: "Orthopedics", icon: Stethoscope, count: "55+ doctors", filter: "Orthopedic" },
  { name: "Women's Health", icon: Heart, count: "65+ doctors", filter: "Gynecologist" },
  { name: "Eye Care", icon: ShieldCheck, count: "45+ doctors", filter: "Ophthalmologist" },
];

const filterOptions = [
  "All",
  "Cardiologist",
  "Dermatologist",
  "Neurologist",
  "Pediatrician",
  "General Physician",
  "Orthopedic",
  "Gynecologist",
  "Ophthalmologist",
];

function App() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [activeSpecialty, setActiveSpecialty] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("10:00 AM");
  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(search.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(search.toLowerCase());

      const matchesSpecialty =
        activeSpecialty === "All" ||
        doctor.specialty.toLowerCase() === activeSpecialty.toLowerCase();

      return matchesSearch && matchesSpecialty;
    });
  }, [search, activeSpecialty]);

  function openBooking(doctor: Doctor) {
    setSelectedDoctor(doctor);
    setBookingConfirmed(false);
    setBookingDate("");
    setBookingTime("10:00 AM");
    setPatientName("");
    setPatientEmail("");
  }

  function handleBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBookingConfirmed(true);
  }

  function closeBooking() {
    setSelectedDoctor(null);
    setBookingConfirmed(false);
  }

  return (
    <div className="app-shell">
      <div className="top-strip">
        <span><Heart size={13} /> Your health, our priority.</span>
        <span className="top-strip-right">
          Compassionate care, made simpler <ArrowUpRight size={13} />
        </span>
      </div>

      <header className="main-header">
        <a href="#home" className="logo">
          <span className="logo-icon"><Heart size={20} fill="currentColor" /></span>
          <span>Medi<span>Connect</span></span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>

        <nav className={mobileMenuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#specialties" onClick={() => setMobileMenuOpen(false)}>Specialities</a>
          <a href="#doctors" onClick={() => setMobileMenuOpen(false)}>Find a doctor</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About us</a>
        </nav>

        <div className="header-actions">
          <a href="#doctors" className="login-link">Explore doctors</a>
          <a href="#doctors" className="header-cta">
            Book an appointment <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" /> CARE THAT PUTS YOU FIRST
            </div>

            <h1>
              Your health journey,
              <br />
              <em>made simpler.</em>
            </h1>

            <p className="hero-description">
              Find trusted doctors, book appointments and take
              charge of your wellbeing — all in one thoughtful place.
            </p>

            <div className="hero-buttons">
              <a href="#doctors" className="primary-button">
                Find your doctor <ArrowRight size={17} />
              </a>
              <a href="#about" className="secondary-button">
                How it works <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="hero-trust">
              <div className="avatar-stack">
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100" alt="" />
                <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100" alt="" />
                <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100" alt="" />
              </div>
              <div>
                <div className="trust-stars">★★★★★</div>
                <span>Care starts with the right connection.</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1100"
                alt="Doctor speaking with a patient in a bright clinic"
              />
              <div className="image-caption">
                <span className="caption-icon">
                  <Heart size={17} fill="currentColor" />
                </span>
                <div>
                  <strong>Care, with you in mind.</strong>
                  <small>Every step of the way.</small>
                </div>
              </div>
            </div>

            <div className="floating-card floating-card-top">
              <span className="floating-icon"><ShieldCheck size={20} /></span>
              <div>
                <strong>Trusted care</strong>
                <small>Doctors you can count on</small>
              </div>
            </div>

            <div className="floating-card floating-card-bottom">
              <span className="online-dot" />
              <div>
                <strong>Appointments made easy</strong>
                <small>Find a time that works for you</small>
              </div>
            </div>

            <div className="hero-decoration">+</div>
          </div>
        </section>

        <section className="search-section">
          <div className="search-heading">
            <span className="eyebrow">LET'S FIND THE RIGHT CARE</span>
            <h2>What can we help you with?</h2>
          </div>

          <div className="doctor-search">
            <div className="search-field">
              <Search size={19} />
              <input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setActiveSpecialty("All");
                }}
                placeholder="Search doctors or specialities..."
                aria-label="Search doctors or specialities"
              />
            </div>

            <a href="#doctors" className="search-submit">
              Find care <ArrowRight size={17} />
            </a>
          </div>

          <div className="search-note">
            <ShieldCheck size={14} />
            Simple, secure and convenient appointment discovery.
          </div>
        </section>

        <section className="specialties-section section-padding" id="specialties">
          <div className="section-heading">
            <div>
              <span className="eyebrow">CARE FOR EVERY YOU</span>
              <h2>Explore by <em>speciality.</em></h2>
            </div>
            <a href="#doctors" className="view-link">
              View all doctors <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="specialty-grid">
            {specialties.map((specialty) => {
              const Icon = specialty.icon;

              return (
                <button
                  className={`specialty-card ${activeSpecialty === specialty.filter ? "selected" : ""}`}
                  key={specialty.name}
                  onClick={() => {
                    setActiveSpecialty(specialty.filter);
                    document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <span className="specialty-icon"><Icon size={23} /></span>
                  <strong>{specialty.name}</strong>
                  <small>{specialty.count}</small>
                  <span className="specialty-arrow"><ArrowUpRight size={17} /></span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="doctors-section section-padding" id="doctors">
          <div className="section-heading">
            <div>
              <span className="eyebrow">MEET YOUR CARE TEAM</span>
              <h2>Doctors who <em>care.</em></h2>
              <p className="section-subtitle">
                Thoughtful professionals, here to help you feel your best.
              </p>
            </div>
            <span className="doctor-total">{filteredDoctors.length} doctors found</span>
          </div>

          <div className="doctor-filters">
            {filterOptions.map((item) => (
              <button
                key={item}
                className={activeSpecialty === item ? "filter-chip active" : "filter-chip"}
                onClick={() => setActiveSpecialty(item)}
              >
                {item === "All" ? "All doctors" : item}
              </button>
            ))}
          </div>

          <div className="doctor-grid">
            {filteredDoctors.map((doctor) => (
              <article className="doctor-card" key={doctor.id}>
                <div className="doctor-image">
                  <img src={doctor.image} alt={doctor.name} />
                  <span className="doctor-availability"><span /> Available</span>
                </div>

                <div className="doctor-details">
                  <div className="doctor-specialty">{doctor.specialty}</div>
                  <h3>{doctor.name}</h3>
                  <p>{doctor.experience}</p>

                  <div className="doctor-meta">
                    <span className="doctor-rating">★ {doctor.rating}</span>
                    <span>${doctor.fee} <small>/ visit</small></span>
                  </div>

                  <div className="doctor-next">
                    <Clock3 size={14} /> {doctor.availability}
                  </div>

                  <button
                    className="view-profile-button"
                    onClick={() => navigate(`/doctor/${doctor.id}`)}
                  >
                    VIEW FULL PROFILE <ArrowUpRight size={15} />
                  </button>

                  <button
                    className="doctor-book-button"
                    onClick={() => openBooking(doctor)}
                  >
                    Book appointment <ArrowUpRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="no-results">
              <Search size={28} />
              <h3>No doctors found</h3>
              <p>Try another name or speciality.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveSpecialty("All");
                }}
              >
                Clear search
              </button>
            </div>
          )}
        </section>

        <section className="how-section section-padding" id="about">
          <div className="how-intro">
            <span className="eyebrow">A BETTER WAY TO GET CARE</span>
            <h2>Good care starts with <em>one simple step.</em></h2>
            <p>
              From finding the right specialist to confirming your visit,
              we make the process feel a little less complicated.
            </p>
            <a href="#doctors" className="primary-button">
              Get started <ArrowRight size={16} />
            </a>
          </div>

          <div className="steps-list">
            <div className="step-item">
              <span>01</span>
              <div>
                <h3>Find your specialist</h3>
                <p>Explore doctors by speciality and discover someone who fits your needs.</p>
              </div>
              <Search size={21} />
            </div>

            <div className="step-item">
              <span>02</span>
              <div>
                <h3>Choose your time</h3>
                <p>Find an available appointment that works with your schedule.</p>
              </div>
              <CalendarDays size={21} />
            </div>

            <div className="step-item">
              <span>03</span>
              <div>
                <h3>Feel more connected</h3>
                <p>Get your appointment details and take the next step in your care journey.</p>
              </div>
              <Heart size={21} />
            </div>
          </div>
        </section>

        <section className="care-banner">
          <div>
            <span className="eyebrow">HERE WHEN YOU NEED US</span>
            <h2>Make time for <em>your health.</em></h2>
            <p>Your next step towards better care can start right here.</p>
          </div>

          <a href="#doctors" className="banner-button">
            Find a doctor <ArrowRight size={17} />
          </a>

          <div className="banner-decoration"><Heart size={90} /></div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="logo">
              <span className="logo-icon"><Heart size={20} fill="currentColor" /></span>
              <span>Medi<span>Connect</span></span>
            </a>
            <p>
              Care that connects. Health that matters. A more thoughtful
              way to discover your next step in healthcare.
            </p>
          </div>

          <div className="footer-column">
            <strong>Explore</strong>
            <a href="#home">Home</a>
            <a href="#specialties">Specialities</a>
            <a href="#doctors">Find a doctor</a>
          </div>

          <div className="footer-column">
            <strong>About</strong>
            <a href="#about">How it works</a>
            <a href="#about">Our approach</a>
            <a href="#about">Contact</a>
          </div>

          <div className="footer-column">
            <strong>Information</strong>
            <a href="#about">Privacy</a>
            <a href="#about">Terms</a>
            <a href="#about">Help centre</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} MediConnect. Concept website for portfolio demonstration.
          </span>
          <span>Made with care <Heart size={13} fill="currentColor" /></span>
        </div>
      </footer>

      {selectedDoctor && (
        <div className="booking-overlay" onClick={closeBooking}>
          <section
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Book an appointment"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" onClick={closeBooking} aria-label="Close booking">
              <X size={21} />
            </button>

            {bookingConfirmed ? (
              <div className="booking-success">
                <span className="success-icon"><CheckCircle2 size={34} /></span>
                <span className="eyebrow">REQUEST RECEIVED</span>
                <h2>You're one step closer to care.</h2>
                <p>
                  Your demo appointment request with <strong>{selectedDoctor.name}</strong> has been recorded on this page.
                </p>

                <div className="confirmation-details">
                  <span>{bookingDate}</span>
                  <strong>{bookingTime}</strong>
                </div>

                <button className="primary-button modal-submit" onClick={closeBooking}>
                  Done <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <span className="eyebrow">YOUR NEXT STEP</span>
                <h2>Book an appointment.</h2>

                <div className="selected-doctor">
                  <img src={selectedDoctor.image} alt={selectedDoctor.name} />
                  <div>
                    <strong>{selectedDoctor.name}</strong>
                    <span>{selectedDoctor.specialty} · ${selectedDoctor.fee}</span>
                  </div>
                </div>

                <form className="booking-form" onSubmit={handleBooking}>
                  <label>
                    Your name
                    <input
                      value={patientName}
                      onChange={(event) => setPatientName(event.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </label>

                  <label>
                    Email address
                    <input
                      type="email"
                      value={patientEmail}
                      onChange={(event) => setPatientEmail(event.target.value)}
                      placeholder="you@example.com"
                      required
                    />
                  </label>

                  <div className="form-row">
                    <label>
                      Preferred date
                      <input
                        type="date"
                        value={bookingDate}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(event) => setBookingDate(event.target.value)}
                        required
                      />
                    </label>

                    <label>
                      Time slot
                      <select
                        value={bookingTime}
                        onChange={(event) => setBookingTime(event.target.value)}
                      >
                        <option>10:00 AM</option>
                        <option>11:30 AM</option>
                        <option>1:00 PM</option>
                        <option>3:30 PM</option>
                        <option>5:00 PM</option>
                      </select>
                    </label>
                  </div>

                  <button type="submit" className="primary-button modal-submit">
                    Confirm demo booking <ArrowRight size={16} />
                  </button>

                  <p className="form-disclaimer">
                    <ShieldCheck size={13} /> This is a portfolio demo. No real appointment is created.
                  </p>
                </form>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
