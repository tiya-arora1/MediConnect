
import { useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Heart,
  Languages,
  GraduationCap,
  Star,
  X,
  CheckCircle2,
} from "lucide-react";
import "./App.css";

const doctors = [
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
    about: "Dr. Aisha focuses on preventive healthcare, routine consultations and overall wellbeing.",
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
    about: "Dr. Isabella provides women's healthcare consultations with an emphasis on attentive care.",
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

export default function DoctorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [reason, setReason] = useState("");

  const doctor = doctors.find((item) => item.id === Number(id));

  const closeBooking = () => {
    setBookingOpen(false);
    setBookingSuccess(false);
  };

  const handleBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBookingSuccess(true);
  };

  if (!doctor) {
    return (
      <main className="doctor-profile-page">
        <h2>Doctor not found</h2>
        <button onClick={() => navigate("/")}>Back to home</button>
      </main>
    );
  }

  return (
    <main className="doctor-profile-page">
      <div className="profile-page-container">
        <button className="profile-back-button" onClick={() => navigate("/")}>
          <ArrowLeft size={17} /> Back to doctors
        </button>

        <div className="profile-page-card">
          <div className="profile-page-image">
            <img src={doctor.image} alt={doctor.name} />
          </div>

          <div className="profile-page-content">
            <span className="eyebrow">MEET YOUR DOCTOR</span>
            <h1>{doctor.name}</h1>
            <p className="profile-page-specialty">{doctor.specialty}</p>

            <div className="profile-page-rating">
              <Star size={17} fill="currentColor" /> {doctor.rating}
              <span>Patient rating (demo)</span>
            </div>

            <div className="profile-page-stats">
              <div>
                <Clock3 />
                <strong>{doctor.experience}</strong>
                <span>Experience</span>
              </div>
              <div>
                <CalendarDays />
                <strong>{doctor.availability}</strong>
                <span>Availability</span>
              </div>
              <div>
                <Heart />
                <strong>${doctor.fee}</strong>
                <span>Consultation fee</span>
              </div>
            </div>

            <div className="profile-page-info">
              <h3>About the doctor</h3>
              <p>{doctor.about}</p>

              <h3>
                <GraduationCap size={19} /> Qualifications
              </h3>
              <p>{doctor.qualification}</p>

              <h3>
                <Languages size={19} /> Languages spoken
              </h3>
              <p>{doctor.languages}</p>
            </div>

            <button
              className="primary-button profile-page-book"
              onClick={() => setBookingOpen(true)}
            >
              Book an appointment <ArrowUpRight size={17} />
            </button>

            <p className="profile-disclaimer">
              Demonstration profile. Credentials and availability are sample data.
            </p>
          </div>
        </div>
      </div>

      {bookingOpen && (
        <div
          className="profile-booking-overlay"
          onClick={closeBooking}
        >
          <div
            className="profile-booking-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="profile-booking-close"
              onClick={closeBooking}
              aria-label="Close booking form"
            >
              <X size={21} />
            </button>

            {!bookingSuccess ? (
              <>
                <span className="eyebrow">MEDICONNECT APPOINTMENTS</span>
                <h2>Book your consultation</h2>
                <p className="profile-booking-subtitle">
                  Complete the details below to request your appointment.
                </p>

                <div className="profile-booking-doctor">
                  <img src={doctor.image} alt={doctor.name} />
                  <div>
                    <strong>{doctor.name}</strong>
                    <span>{doctor.specialty}</span>
                    <span>${doctor.fee} consultation fee</span>
                  </div>
                </div>

                <form
                  className="profile-booking-form"
                  onSubmit={handleBooking}
                >
                  <label>
                    Your full name
                    <input
                      type="text"
                      placeholder="Enter your name"
                      value={patientName}
                      onChange={(event) => setPatientName(event.target.value)}
                      required
                    />
                  </label>

                  <label>
                    Email address
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={patientEmail}
                      onChange={(event) => setPatientEmail(event.target.value)}
                      required
                    />
                  </label>

                  <div className="profile-booking-row">
                    <label>
                      Appointment date
                      <input
                        type="date"
                        value={appointmentDate}
                        onChange={(event) => setAppointmentDate(event.target.value)}
                        required
                      />
                    </label>

                    <label>
                      Preferred time
                      <select
                        value={appointmentTime}
                        onChange={(event) => setAppointmentTime(event.target.value)}
                        required
                      >
                        <option value="">Select time</option>
                        <option value="9:00 AM">9:00 AM</option>
                        <option value="10:30 AM">10:30 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="2:30 PM">2:30 PM</option>
                        <option value="4:00 PM">4:00 PM</option>
                      </select>
                    </label>
                  </div>

                  <label>
                    Reason for visit
                    <textarea
                      placeholder="Briefly describe your concern (optional)"
                      value={reason}
                      onChange={(event) => setReason(event.target.value)}
                      rows={3}
                    />
                  </label>

                  <button type="submit" className="primary-button profile-booking-submit">
                    Confirm appointment <ArrowUpRight size={17} />
                  </button>
                </form>
              </>
            ) : (
              <div className="profile-booking-success">
                <CheckCircle2 size={55} />
                <span className="eyebrow">REQUEST COMPLETED</span>
                <h2>Appointment requested!</h2>
                <p>
                  Thank you, {patientName}. Your demo appointment request
                  with <strong>{doctor.name}</strong> has been recorded on this
                  screen.
                </p>

                <div className="profile-booking-summary">
                  <p><strong>Date:</strong> {appointmentDate}</p>
                  <p><strong>Time:</strong> {appointmentTime}</p>
                  <p><strong>Consultation fee:</strong> ${doctor.fee}</p>
                </div>

                <button
                  className="primary-button profile-booking-submit"
                  onClick={closeBooking}
                >
                  Back to doctor profile
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
