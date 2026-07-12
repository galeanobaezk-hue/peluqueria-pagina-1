import React, { useState, useEffect } from "react";
import { 
  Scissors, 
  Palette, 
  Sparkles, 
  Heart, 
  Clock, 
  MapPin, 
  Phone, 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Check, 
  X, 
  Menu, 
  ArrowRight, 
  Instagram, 
  MessageSquare, 
  Map, 
  User, 
  CheckCircle2, 
  HelpCircle,
  Award
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Service, Appointment, Review } from "./types";
import hairdressingBg from "./assets/images/pink_hairdressing_bg_1783821308263.jpg";

// Constant Data matching user screenshots and theme
const SERVICES_DATA: Service[] = [
  {
    id: "coloracion",
    name: "Coloración Balayage",
    category: "cabello",
    description: "Balayage, mechas, reflejos y tintes completos con técnicas avanzadas para un resultado natural, luminoso y brillante.",
    price: "desde 45€",
    icon: "Palette",
    popular: true
  },
  {
    id: "alisado",
    name: "Alisado & Keratina",
    category: "tratamientos",
    description: "Tratamientos reconstructores premium para un cabello perfectamente liso, sedoso, fuerte y libre de encrespamiento.",
    price: "desde 90€",
    icon: "Sparkles",
    popular: true
  },
  {
    id: "manicura",
    name: "Manicura & Uñas",
    category: "uñas",
    description: "Nail art exclusivo, esmaltado semipermanente de larga duración, extensiones en acrílico y spa para el cuidado de tus manos.",
    price: "desde 20€",
    icon: "Heart"
  },
  {
    id: "rizos",
    name: "Rizos, Peinados & Trenzas",
    category: "estilo",
    description: "Definición experta de rizos (método curly), recogidos elegantes para eventos especiales y trenzados artísticos vanguardistas.",
    price: "desde 25€",
    icon: "Scissors"
  },
  {
    id: "corte",
    name: "Corte & Estilo Boutique",
    category: "cabello",
    description: "Asesoría de visagismo personalizada para encontrar el corte que mejor define tus facciones y se adapta a tu estilo de vida.",
    price: "desde 25€",
    icon: "Scissors"
  },
  {
    id: "botox",
    name: "Botox Capilar e Hidratación",
    category: "tratamientos",
    description: "Nutrición profunda e hidratación intensiva que rejuvenece la fibra capilar aportando un brillo deslumbrante de larga duración.",
    price: "desde 35€",
    icon: "Sparkles"
  }
];

const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev1",
    author: "María José Ramos",
    rating: 5,
    date: "10 Jul 2026",
    comment: "¡Excelente experiencia! Me hice el Balayage y el cabello me quedó espectacular, súper sedoso y con un brillo natural increíble. El trato de Carol y su equipo es inmejorable, te asesoran con mucha paciencia. ¡Volveré seguro!",
    serviceReviewed: "Coloración Balayage"
  },
  {
    id: "rev2",
    author: "Laura Fernández",
    rating: 5,
    date: "04 Jul 2026",
    comment: "Llevo haciendo las uñas aquí desde hace meses. El nail art es súper detallado, creativo y duran muchísimo tiempo intactas. Además el salón es precioso, transmite mucha paz y profesionalidad. Totalmente recomendado.",
    serviceReviewed: "Manicura & Uñas"
  },
  {
    id: "rev3",
    author: "Elena Martínez",
    rating: 5,
    date: "28 Jun 2026",
    comment: "Tengo cabello rizado y es súper difícil encontrar un sitio donde sepan tratarlo. Aquí me hicieron una definición de rizos maravillosa, recuperé volumen y brillo. El trato es de lujo.",
    serviceReviewed: "Rizos, Peinados & Trenzas"
  }
];

const GALLERY_IMAGES = [
  {
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7xGkjbqrAjBAMq8IuE6or5D9XE4EITQP54_tsAHlF7ldJtmNi0AQ0hAN8E6ARv8MApGzZ5JCsUUi_ovLh4qx41gPcm3TtAvFePBNK6TZGlnGOVfQG0a4r0eFTOZEMfr-FqtrmXahyOQ9oQHdu3AuRNrcyrMkEEzd26l8m3onjGdKkXs_kW2TZa9MAeUtxwhl4O37xyotbaLqeIC6sL727xTqqQLc9shujv4AVMNugpTykioqx1SjibfEczksZXKRP",
    title: "Cabello Liso & Reflejos",
    category: "Coloración"
  },
  {
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmoNVf5Llc768IRfO1lqzIqscKFPzKaoWwSD0hR5TCu2momM_IlVpcIbb9CEEGDHWsqnoldF29xiPj6-FW_5px7YYs4k9qPw-fQWtxj_Spw8QPJajPFX9sHIr0NxCbgHnAMdGbpRbzx3XjNv8bNYWb1ThtQc_RNUUnn7PZ5TCdCy9WiAl18PmOuBrIFp1Ss1hpDheUw3I_FFuHDLVEoyoATuVQ5qW9H_mywtASlOjyqOy0r5ivNAyAP2nYr8LT4BO0",
    title: "Balayage Premium",
    category: "Coloración"
  },
  {
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcPhw41gV2KETzIJR_BED3WNRacXJuNoYRHmhDNPqwPd-wqNfi0eTCRa0TVHfNbSGfJ6JD7JDDINYvVJGKpIGxsfJH2sA_ClSjKzbGDB_oFKk5K_i1dGb8v4IPkrBjFbMjx6-9hKl0VHW69akyeBltumLZyrXHKfFZsJJD88Wiu2hzJxktr12OH-ysLfLJinhjkIHhImCUbOZRTfXr164yul0bCS2HR9fkoKbSu8s1cJJSAZWP5sVagPQhhwrAatES",
    title: "Ondas XXL Elegantes",
    category: "Peinado"
  },
  {
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCF-BdUVPbZgEo5IzDMEPGRlofX0K263EM1soBmw1shYgyciRLAfg5YuWEBFndo_GfkEG07vgWTm_qlkYmXeqYlpqhH8FucFBoJ68DWaLhaNolWf3fy3UjTU7NGBgjAlSzUYg2f6-svbnTZ3e8LJl5sS8JmK7vI0b7uOT3_V4D8SFJ_5vGRxozCKTUHn2BFTGpkp7UPMlYhkjAe23nTLdew6RFNUFYR9T8oyc98P-oJPcnznuQwdfSsitBV8gdqaFHC",
    title: "Nail Art Leopardo & Nude",
    category: "Manicura"
  },
  {
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCSLQ29qG6LVJlN9ej7lB2AYDqGHxULgar93VWtXBfBb9MVQ-__h8RbeuKC9OD6NYIQqbaJAxPIT6YobIyK8VdPADLF1ga0Sca1bI6eZrNVZrZ8LY36ToI8yqmqZaMz6HryKV10_5bDhSfzWTPmXQlAfgyux2OBh-zb--gCoPPKS9wNozaDgZDzx7TeIFBTPYlcIvPEbghSz-MZwjhGOXHtoOcf77F6cVIlJTDNdVXzdGr9-2ZNXPxolN9hpFvnHeWz",
    title: "Nail Art Corazones 3D",
    category: "Manicura"
  },
  {
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBj-6MoMNOiZAJQajq7g7e3f6hH56cW5uVyN7W_RHWUylb0vD_EpZa34oTDDoITl1bwVWOAq802BtsO-RkytOnV20qQUC7GJTyybfPvTgmRmPL3yICIZ31TOw5Vvmk9Nwr1COjHQp2aeApkyqyRrVLAYmNGiIOLMMcfdCWZvKzEjOqaElP-jn-d4m7FfCkcriyh3dJNqcQi8D7wOo7sBo-_qUzz51viGZYQypQLxmksuY-DA-6wtjl7hw1n0lgqYI5o",
    title: "Manicura Cloud Art",
    category: "Manicura"
  }
];

export default function App() {
  // State variables
  const [activeCategory, setActiveCategory] = useState<string>("todos");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  
  // Reviews state
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem("dcarol_reviews");
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });
  const [newReviewAuthor, setNewReviewAuthor] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");
  const [newReviewService, setNewReviewService] = useState("");
  const [reviewSuccessMsg, setReviewSuccessMsg] = useState("");

  // Booking Wizard states
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [bookingStep, setBookingStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [clientName, setClientName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [clientComments, setClientComments] = useState<string>("");
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem("dcarol_appointments");
    return saved ? JSON.parse(saved) : [];
  });

  // Logo upload state
  const [logoUrl, setLogoUrl] = useState<string>(() => {
    return localStorage.getItem("dcarol_logo_url") || "";
  });
  const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);
  const [logoInputUrl, setLogoInputUrl] = useState("");

  // Testimonials slide state
  const [reviewIndex, setReviewIndex] = useState(0);

  // Time slots for booking
  const TIME_SLOTS = [
    "10:00", "11:00", "12:00", "13:00", "14:00", 
    "16:00", "17:00", "18:00", "19:00"
  ];

  // Auto-scroll next review
  useEffect(() => {
    const interval = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  // Handle saving review
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewComment.trim()) return;

    const newReview: Review = {
      id: "rev_" + Date.now(),
      author: newReviewAuthor,
      rating: newReviewRating,
      date: new Date().toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }),
      comment: newReviewComment,
      serviceReviewed: newReviewService || undefined
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem("dcarol_reviews", JSON.stringify(updatedReviews));

    // Reset fields
    setNewReviewAuthor("");
    setNewReviewRating(5);
    setNewReviewComment("");
    setNewReviewService("");
    setReviewSuccessMsg("¡Muchas gracias por tu valoración!");
    setTimeout(() => setReviewSuccessMsg(""), 5000);
  };

  // Handle booking appointment
  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !selectedDate || !selectedTime || !clientName || !clientPhone) return;

    const newAppointment: Appointment = {
      id: "app_" + Date.now(),
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      date: selectedDate,
      time: selectedTime,
      clientName,
      clientPhone,
      comments: clientComments,
      status: "pendiente",
      createdAt: new Date().toISOString()
    };

    const updatedApps = [newAppointment, ...appointments];
    setAppointments(updatedApps);
    localStorage.setItem("dcarol_appointments", JSON.stringify(updatedApps));

    // Proceed to success step (Step 4)
    setBookingStep(4);
  };

  // Format WhatsApp Link
  const getWhatsAppLink = (app: Appointment) => {
    const text = encodeURIComponent(
      `¡Hola! Me gustaría confirmar mi solicitud de reserva en Peluquería D' Carol:\n\n` +
      `💇‍♀️ Servicio: ${app.serviceName}\n` +
      `📅 Fecha: ${app.date}\n` +
      `🕒 Hora: ${app.time}\n` +
      `👤 Cliente: ${app.clientName}\n` +
      `📞 Teléfono: ${app.clientPhone}\n` +
      `💬 Comentarios: ${app.comments || "Ninguno"}\n\n` +
      `Quedo a la espera de vuestra confirmación. ¡Muchas gracias!`
    );
    return `https://wa.me/34653437840?text=${text}`;
  };

  // Handle Logo Upload via file
  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setLogoUrl(base64String);
        localStorage.setItem("dcarol_logo_url", base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Logo via url input
  const handleLogoUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (logoInputUrl.trim()) {
      setLogoUrl(logoInputUrl.trim());
      localStorage.setItem("dcarol_logo_url", logoInputUrl.trim());
      setLogoInputUrl("");
      setIsLogoModalOpen(false);
    }
  };

  // Handle Reset Logo
  const handleResetLogo = () => {
    setLogoUrl("");
    localStorage.removeItem("dcarol_logo_url");
    setIsLogoModalOpen(false);
  };

  // Check if salon is currently open based on Madrid standard hours
  const isSalonOpenCurrently = () => {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTimeVal = hours * 60 + minutes;

    if (day >= 1 && day <= 5) {
      // Lunes a Viernes: 10:00 - 20:00 (600 to 1200)
      return currentTimeVal >= 600 && currentTimeVal < 1200;
    } else if (day === 6) {
      // Sábados: 09:30 - 15:00 (570 to 900)
      return currentTimeVal >= 570 && currentTimeVal < 900;
    }
    return false;
  };

  // Get active image object
  const activeImage = selectedImageIndex !== null ? GALLERY_IMAGES[selectedImageIndex] : null;

  // Render correct Lucide icon based on string
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "Palette": return <Palette className="w-6 h-6 text-primary" />;
      case "Sparkles": return <Sparkles className="w-6 h-6 text-primary" />;
      case "Heart": return <Heart className="w-6 h-6 text-primary" />;
      case "Scissors": return <Scissors className="w-6 h-6 text-primary" />;
      default: return <Sparkles className="w-6 h-6 text-primary" />;
    }
  };

  // Scroll smoothly to a section
  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Filter services by category
  const filteredServices = activeCategory === "todos" 
    ? SERVICES_DATA 
    : SERVICES_DATA.filter(s => s.category === activeCategory);

  return (
    <div className="bg-background text-on-surface font-sans antialiased min-h-screen selection:bg-primary-fixed-dim selection:text-on-primary-fixed">
      
      {/* ---------------- NAVIGATION BAR ---------------- */}
      <header className="fixed top-0 left-0 w-full z-40 bg-surface/90 backdrop-blur-md border-b border-outline-variant/30 transition-all">
        <div className="flex justify-between items-center w-full px-5 md:px-16 py-4 max-w-7xl mx-auto">
          {/* Brand Logo / Styled Title */}
          <button 
            id="btn-logo"
            onClick={() => scrollToSection("root")} 
            className="flex items-center gap-2 text-left cursor-pointer focus-ring rounded-lg py-1"
          >
            <img 
              id="img-logo"
              alt="Peluquería D' Carol Logo" 
              className="h-10 w-auto object-contain" 
              src="https://lh3.googleusercontent.com/aida/AP1WRLu0UBBx88uECRt-i85cAjX8_uqe6W922PLkIBH-SXGrm07n41tqVCcr4VeqAnWEC9rQBXVnrwnhWToZApJWQqUW6lFa8Fjza2ND89oky2APIqD7p92q34a-NLvtdlDFD8Ftkk4nPwzrW7k1VnyA0oyoVuFZOtGBYeZ1M6HETjin3sBhm_oxXBGGWERqzzEhwxBUnxSfmO2HUj1K3aUF6x55yPpT1nUd1LLPSg8_8mldvRDS3Ydht0AI8A"
            />
          </button>

          {/* Desktop Nav Items */}
          <nav id="nav-desktop" className="hidden md:flex items-center gap-8">
            <button 
              id="nav-btn-servicios"
              onClick={() => scrollToSection("servicios")} 
              className="font-sans font-medium text-sm tracking-widest text-secondary hover:text-primary transition-colors cursor-pointer uppercase py-2"
            >
              Servicios
            </button>
            <button 
              id="nav-btn-galeria"
              onClick={() => scrollToSection("galeria")} 
              className="font-sans font-medium text-sm tracking-widest text-secondary hover:text-primary transition-colors cursor-pointer uppercase py-2"
            >
              Galería
            </button>
            <button 
              id="nav-btn-salon"
              onClick={() => scrollToSection("salon")} 
              className="font-sans font-medium text-sm tracking-widest text-secondary hover:text-primary transition-colors cursor-pointer uppercase py-2"
            >
              El Salón
            </button>
            <button 
              id="nav-btn-resenas"
              onClick={() => scrollToSection("resenas")} 
              className="font-sans font-medium text-sm tracking-widest text-secondary hover:text-primary transition-colors cursor-pointer uppercase py-2"
            >
              Opiniones
            </button>
            <button 
              id="nav-btn-contacto"
              onClick={() => scrollToSection("contacto")} 
              className="font-sans font-medium text-sm tracking-widest text-secondary hover:text-primary transition-colors cursor-pointer uppercase py-2"
            >
              Contacto
            </button>
          </nav>

          {/* Nav Right (Booking & Hamburger) */}
          <div className="flex items-center gap-4">
            {/* Show Booking Status dashboard link if appointments booked locally */}
            {appointments.length > 0 && (
              <button
                id="btn-appointments-badge"
                onClick={() => {
                  setSelectedService(null);
                  setIsBookingModalOpen(true);
                  setBookingStep(5); // Direct to saved appointments list
                }}
                className="hidden lg:flex items-center gap-1 text-xs bg-primary-fixed text-primary px-3 py-1.5 rounded-full hover:bg-primary-fixed-dim transition-all font-medium"
              >
                <Calendar className="w-3.5 h-3.5" />
                Mis Citas ({appointments.length})
              </button>
            )}

            <button 
              id="btn-nav-reservar"
              onClick={() => {
                setSelectedService(SERVICES_DATA[0]);
                setBookingStep(1);
                setIsBookingModalOpen(true);
              }}
              className="hidden md:inline-flex items-center justify-center bg-primary text-on-primary px-6 py-3 rounded-md font-sans text-xs uppercase tracking-widest font-semibold hover:bg-primary-container transition-all hover:scale-[1.02] active:scale-95 shadow-md shadow-primary/10 cursor-pointer"
            >
              Reservar cita
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button 
              id="btn-mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="md:hidden text-primary p-1 focus-ring rounded-lg"
              aria-label="Toggle menu"
            >
              <Menu className="w-7 h-7" />
            </button>
          </div>
        </div>
      </header>

      {/* ---------------- MOBILE DRAWER OVERLAY ---------------- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              id="mobile-overlay-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />
            <motion.div 
              id="mobile-drawer-container"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-screen w-[80vw] max-w-sm bg-surface shadow-2xl z-50 md:hidden flex flex-col p-6 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-outline-variant/30">
                <span className="font-serif font-bold text-lg text-primary">D' Carol</span>
                <button 
                  id="btn-close-mobile-menu"
                  onClick={() => setIsMobileMenuOpen(false)} 
                  className="p-1 rounded-full hover:bg-surface-container text-secondary"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-6 text-left mb-8">
                <button 
                  id="mobile-btn-servicios"
                  onClick={() => scrollToSection("servicios")} 
                  className="font-sans text-lg font-medium text-secondary hover:text-primary transition-colors uppercase tracking-wider py-1.5"
                >
                  Servicios
                </button>
                <button 
                  id="mobile-btn-galeria"
                  onClick={() => scrollToSection("galeria")} 
                  className="font-sans text-lg font-medium text-secondary hover:text-primary transition-colors uppercase tracking-wider py-1.5"
                >
                  Galería
                </button>
                <button 
                  id="mobile-btn-salon"
                  onClick={() => scrollToSection("salon")} 
                  className="font-sans text-lg font-medium text-secondary hover:text-primary transition-colors uppercase tracking-wider py-1.5"
                >
                  El Salón
                </button>
                <button 
                  id="mobile-btn-resenas"
                  onClick={() => scrollToSection("resenas")} 
                  className="font-sans text-lg font-medium text-secondary hover:text-primary transition-colors uppercase tracking-wider py-1.5"
                >
                  Opiniones
                </button>
                <button 
                  id="mobile-btn-contacto"
                  onClick={() => scrollToSection("contacto")} 
                  className="font-sans text-lg font-medium text-secondary hover:text-primary transition-colors uppercase tracking-wider py-1.5"
                >
                  Contacto
                </button>

                {appointments.length > 0 && (
                  <button 
                    id="mobile-btn-my-appointments"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setSelectedService(null);
                      setIsBookingModalOpen(true);
                      setBookingStep(5);
                    }}
                    className="flex items-center justify-center gap-2 border border-primary/20 bg-primary-fixed text-primary px-4 py-3 rounded-lg font-medium text-sm mt-4"
                  >
                    <Calendar className="w-4 h-4" />
                    Mis Reservas Guardadas ({appointments.length})
                  </button>
                )}
              </div>

              <button 
                id="mobile-btn-reservar-cta"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setSelectedService(SERVICES_DATA[0]);
                  setBookingStep(1);
                  setIsBookingModalOpen(true);
                }}
                className="w-full bg-primary text-on-primary py-4 rounded-md font-sans text-xs uppercase tracking-widest font-semibold hover:bg-primary-container transition-all active:scale-95"
              >
                Reservar Cita
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ---------------- HERO SECTION ---------------- */}
      <section id="hero-section" className="relative h-[90vh] min-h-[600px] flex items-center justify-center pt-16 px-5 md:px-16 overflow-hidden bg-surface-container-lowest">
        {/* Background Editorial Styling Image */}
        <div className="absolute inset-0 z-0">
          <div 
            id="hero-bg-image"
            className="w-full h-full bg-cover bg-center" 
            style={{ 
              backgroundImage: `url(${hairdressingBg})` 
            }}
          />
          {/* Smooth overlay gradient matching High-End Boutique Aesthetic */}
          <div className="absolute inset-0 hero-gradient" />
        </div>

        {/* Content Box */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-6/12 bg-white/75 backdrop-blur-md border border-white/40 p-6 md:p-10 rounded-2xl shadow-xl shadow-black/5 space-y-6 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-serif font-bold text-4xl md:text-5xl text-on-surface leading-tight tracking-tight">
                Tu belleza,<br />
                <span className="text-primary italic font-light font-serif">nuestra pasión</span>
              </h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-sm md:text-base text-secondary/90 max-w-lg mx-auto md:mx-0 leading-relaxed font-medium"
            >
              Descubre una experiencia boutique exclusiva en el corazón de Madrid. Cuidado personalizado, tendencias vanguardistas y un ambiente de lujo diseñado para realzar tu estilo único.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-4 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
            >
              <button 
                id="hero-btn-reservar"
                onClick={() => {
                  setSelectedService(SERVICES_DATA[0]);
                  setBookingStep(1);
                  setIsBookingModalOpen(true);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-primary text-on-primary px-8 py-4 rounded-md font-sans text-xs uppercase tracking-widest font-semibold hover:bg-primary-container transition-all hover:scale-[1.02] shadow-lg shadow-primary/20 cursor-pointer"
              >
                Reservar ahora
              </button>
              
              <button 
                id="hero-btn-ver-servicios"
                onClick={() => scrollToSection("servicios")}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-white text-secondary border border-outline-variant px-8 py-4 rounded-md font-sans text-xs uppercase tracking-widest font-semibold hover:bg-surface-container transition-all cursor-pointer"
              >
                Explorar servicios
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES SECTION (BENTO GRID WITH FILTERS) ---------------- */}
      <section id="servicios" className="py-20 px-5 md:px-16 bg-surface-container-lowest border-y border-outline-variant/20">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary">Nuestra Especialidad</span>
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-on-surface">Nuestros Servicios</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
            <p className="font-sans text-sm md:text-base text-secondary max-w-2xl mx-auto">
              Alta peluquería, coloración sofisticada y estética premium adaptados individualmente para ti.
            </p>
          </div>

          {/* Categories Horizontal Selector */}
          <div id="service-filters" className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              { id: "todos", label: "Todos los servicios" },
              { id: "cabello", label: "Cabello" },
              { id: "tratamientos", label: "Alisado & Cuidado" },
              { id: "uñas", label: "Manicura & Pedicura" },
              { id: "estilo", label: "Estilo & Peinados" }
            ].map((cat) => (
              <button
                key={cat.id}
                id={`filter-btn-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer border ${
                  activeCategory === cat.id 
                    ? "bg-primary text-white border-primary shadow-md shadow-primary/15" 
                    : "bg-surface text-secondary border-outline-variant/30 hover:border-primary/40 hover:text-primary"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Services Grid (Bento style layouts) */}
          <div id="services-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, idx) => {
                // Determine layout column spanning to resemble screenshots / bento grid
                const isLarge = service.id === "coloracion" || service.id === "rizos";
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    key={service.id}
                    id={`service-card-${service.id}`}
                    className={`bg-white p-8 rounded-xl shadow-sm border border-outline-variant/20 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 ${
                      isLarge ? "md:col-span-2" : "col-span-1"
                    }`}
                  >
                    <div>
                      {/* Top icon and badge */}
                      <div className="flex items-start justify-between mb-6">
                        <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center">
                          {renderIcon(service.icon)}
                        </div>
                        {service.popular && (
                          <span className="bg-primary-fixed text-primary text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full">
                            Destacado
                          </span>
                        )}
                      </div>

                      {/* Title & Description */}
                      <h3 className="font-serif font-bold text-xl text-on-surface mb-3 group-hover:text-primary transition-colors">
                        {service.name}
                      </h3>
                      <p className="font-sans text-sm text-secondary leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    {/* Footer price & booking action */}
                    <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10 mt-auto">
                      <div>
                        <span className="text-[10px] uppercase text-secondary tracking-widest font-medium block">Precio</span>
                        <span className="font-sans font-bold text-base text-on-surface">{service.price}</span>
                      </div>
                      
                      <button
                        id={`btn-book-service-${service.id}`}
                        onClick={() => {
                          setSelectedService(service);
                          setBookingStep(1);
                          setIsBookingModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-primary group-hover:text-primary-container transition-colors cursor-pointer"
                      >
                        Reservar
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Pricing warning / footnote */}
          <div className="text-center mt-10">
            <p className="text-xs text-secondary italic">
              * Los precios mostrados son orientativos y pueden variar ligeramente según el largo y volumen del cabello. Consúltanos para un presupuesto exacto.
            </p>
          </div>

        </div>
      </section>

      {/* ---------------- GALLERY SECTION ("INSPIRACIÓN DIARIA") ---------------- */}
      <section id="galeria" className="py-20 px-5 md:px-16 bg-surface">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary">Inspiración Diaria</span>
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-on-surface">Nuestro Trabajo</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
            <p className="font-sans text-sm md:text-base text-secondary max-w-2xl mx-auto">
              Retratos reales de nuestros clientes. Resultados profesionales que reflejan amor, arte y técnica en cabello y uñas.
            </p>
          </div>

          {/* Asymmetric Image Grid */}
          <div id="gallery-grid" className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY_IMAGES.map((img, idx) => {
              // Custom spanning for premium editorial look
              return (
                <div 
                  key={idx}
                  id={`gallery-item-${idx}`}
                  onClick={() => setSelectedImageIndex(idx)}
                  className="rounded-xl overflow-hidden shadow-sm aspect-square cursor-pointer relative group border border-outline-variant/10"
                >
                  <img 
                    alt={img.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src={img.url}
                  />
                  {/* Elegant overlay on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <span className="text-[10px] text-primary-fixed uppercase tracking-widest font-bold mb-1">
                      {img.category}
                    </span>
                    <h4 className="font-serif font-bold text-base text-white leading-tight">
                      {img.title}
                    </h4>
                  </div>
                </div>
              );
            })}

            {/* Premium Instagram CTA Banner */}
            <a 
              id="instagram-banner"
              href="https://instagram.com/peluqueriadcarol" 
              target="_blank" 
              rel="noopener noreferrer"
              className="col-span-2 md:col-span-3 rounded-xl overflow-hidden shadow-sm block focus-ring"
            >
              <div className="w-full bg-primary-fixed hover:bg-primary-fixed-dim transition-colors py-8 px-6 text-center flex flex-col items-center justify-center gap-2">
                <Instagram className="w-8 h-8 text-primary mb-1" />
                <h3 className="font-serif font-bold text-lg text-on-surface">Sigue nuestro día a día</h3>
                <span className="font-sans font-semibold text-xs text-primary uppercase tracking-widest flex items-center gap-1.5">
                  @peluqueriadcarol
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          </div>

        </div>
      </section>

      {/* ---------------- PORTFOLIO LIGHTBOX MODAL ---------------- */}
      <AnimatePresence>
        {selectedImageIndex !== null && activeImage && (
          <motion.div 
            id="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          >
            {/* Close trigger */}
            <button 
              id="btn-close-lightbox"
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-6 right-6 text-white p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Navigation buttons */}
            <button 
              id="btn-prev-lightbox"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImageIndex((prev) => (prev! === 0 ? GALLERY_IMAGES.length - 1 : prev! - 1));
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/40 hover:bg-black/60 p-3 rounded-full transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button 
              id="btn-next-lightbox"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImageIndex((prev) => (prev! === GALLERY_IMAGES.length - 1 ? 0 : prev! + 1));
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/40 hover:bg-black/60 p-3 rounded-full transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Content card */}
            <motion.div 
              id="lightbox-card"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full bg-white rounded-xl overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="relative aspect-[4/3] md:aspect-[16/10] bg-black">
                <img 
                  alt={activeImage.title} 
                  className="w-full h-full object-contain" 
                  src={activeImage.url} 
                />
              </div>
              <div className="p-6 bg-white flex justify-between items-center border-t border-outline-variant/10">
                <div>
                  <span className="text-[10px] text-primary uppercase tracking-widest font-bold">
                    {activeImage.category}
                  </span>
                  <h3 className="font-serif font-bold text-lg text-on-surface">
                    {activeImage.title}
                  </h3>
                </div>
                <button
                  id="btn-book-from-lightbox"
                  onClick={() => {
                    const matchService = SERVICES_DATA.find(s => s.name.toLowerCase().includes(activeImage.category.toLowerCase()));
                    setSelectedService(matchService || SERVICES_DATA[0]);
                    setSelectedImageIndex(null);
                    setBookingStep(1);
                    setIsBookingModalOpen(true);
                  }}
                  className="bg-primary text-on-primary text-xs uppercase tracking-wider px-4 py-2.5 rounded-md font-bold hover:bg-primary-container transition-all"
                >
                  Quiero este look
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- THE SALON STORY ---------------- */}
      <section id="salon" className="py-20 px-5 md:px-16 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Image visual */}
          <div className="lg:w-1/2 relative">
            <div className="absolute -inset-4 bg-primary-fixed rounded-xl blur-2xl opacity-40 -z-10 transform translate-x-4 translate-y-4" />
            <img 
              id="img-salon-facade"
              alt="Peluquería D' Carol Fachada" 
              className="relative z-10 rounded-xl shadow-lg w-full object-cover aspect-[4/3] border border-outline-variant/10" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsbdP1cqoAne9vUspZPs8PcZWw_0V6rSKBZRAhvWE2Nf-NNF36SzCvbwtJZD57HF7l8LagSNECxzQM4xWcBym_oR602VZLi2JoT08Fl_vvLyuoxtyIk-7nutMAP6ZO9yuBIWRv0E9l3SzwKCrw8vmRsFDdJpuDwOFRRtnK8TphByJ_Oz6hWSHao3__3hfw5tTcYBtdt0J8UEGlzjqr0lQhb_xZ1rsj6_hwuVEgXvfVhyN8fKLhnoD-_fI-knl15h-T" 
            />
          </div>

          {/* Story Text */}
          <div className="lg:w-1/2 space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary">Estilo Boutique</span>
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-on-surface">El Salón</h2>
            <div className="w-16 h-1 bg-primary rounded-full" />
            
            <p className="font-sans text-sm md:text-base text-secondary leading-relaxed">
              Ubicados en San Fermín-Orcasur, en la <strong>Calle Adora 9, Usera, Madrid</strong>, hemos creado un santuario dedicado a la relajación, desconexión y el cuidado personal.
            </p>
            <p className="font-sans text-sm md:text-base text-secondary leading-relaxed">
              Nuestro equipo de estilistas apasionados se enfoca en entender tu visión individual para transformarla en realidad. Nos enorgullece trabajar de manera meticulosa y personalizada, utilizando exclusivamente productos y marcas premium de vanguardia que garantizan la salud a largo plazo de tu cabello y uñas.
            </p>
            <p className="font-sans text-sm md:text-base text-secondary leading-relaxed font-medium text-on-surface-variant">
              Más que una visita a la peluquería, te invitamos a vivir tu momento de calma y renovación en Madrid.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs text-secondary">
              <span className="flex items-center gap-1.5 bg-surface p-2.5 rounded-lg border border-outline-variant/10">
                <Award className="w-4 h-4 text-primary" /> Estilistas Certificados
              </span>
              <span className="flex items-center gap-1.5 bg-surface p-2.5 rounded-lg border border-outline-variant/10">
                <Sparkles className="w-4 h-4 text-primary" /> Productos Premium 100% Organicos
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* ---------------- PROMOTIONAL BANNER ---------------- */}
      <section id="promo-banner" className="py-12 px-5 bg-primary text-on-primary text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="font-serif font-bold text-2xl md:text-3xl">Agenda abierta este mes</h2>
          <p className="font-sans text-xs md:text-sm text-primary-fixed max-w-lg mx-auto uppercase tracking-widest font-medium">
            Los mejores días y horarios se agotan rápido. ¡Consulta disponibilidad y agenda hoy!
          </p>
          <button 
            id="btn-promo-check"
            onClick={() => {
              setSelectedService(SERVICES_DATA[0]);
              setBookingStep(1);
              setIsBookingModalOpen(true);
            }}
            className="inline-flex items-center justify-center bg-white text-primary px-8 py-3.5 rounded-md font-sans text-xs uppercase tracking-widest font-bold hover:bg-surface-container transition-all shadow-md cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            Consultar disponibilidad
          </button>
        </div>
      </section>

      {/* ---------------- REVIEWS & FEEDBACK FORM ---------------- */}
      <section id="resenas" className="py-20 px-5 md:px-16 bg-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Real Reviews Showcase (Slider / Highlight) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary">Opiniones Reales</span>
              <h2 className="font-serif font-bold text-3xl text-on-surface">Lo que dicen nuestros clientes</h2>
              <div className="w-16 h-1 bg-primary rounded-full" />
            </div>

            {/* Testimonials Slider */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/15 relative min-h-[220px] flex flex-col justify-between">
              <div>
                {/* Stars */}
                <div className="flex gap-1 text-amber-500 mb-4">
                  {Array.from({ length: reviews[reviewIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                {/* Comment */}
                <p className="font-sans text-sm md:text-base text-secondary italic leading-relaxed mb-6">
                  "{reviews[reviewIndex].comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center justify-between border-t border-outline-variant/10 pt-4">
                <div>
                  <h4 className="font-sans font-bold text-sm text-on-surface">
                    {reviews[reviewIndex].author}
                  </h4>
                  {reviews[reviewIndex].serviceReviewed && (
                    <span className="text-[11px] text-primary font-medium">
                      Servicio: {reviews[reviewIndex].serviceReviewed}
                    </span>
                  )}
                </div>
                <span className="text-xs text-secondary">
                  {reviews[reviewIndex].date}
                </span>
              </div>
            </div>

            {/* Nav dots */}
            <div className="flex gap-2 justify-center lg:justify-start">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  id={`review-dot-${i}`}
                  onClick={() => setReviewIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    reviewIndex === i ? "bg-primary w-6" : "bg-outline-variant hover:bg-primary-fixed-dim"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Feedback Input Form */}
          <div className="lg:col-span-5 bg-white p-8 rounded-xl shadow-sm border border-outline-variant/20">
            <h3 className="font-serif font-bold text-xl text-on-surface mb-2">
              Déjanos tu opinión
            </h3>
            <p className="font-sans text-xs text-secondary mb-6 leading-relaxed">
              Tu opinión es muy valiosa para ayudarnos a seguir mejorando y ofrecerte siempre el mejor servicio.
            </p>

            <form onSubmit={handleAddReview} className="space-y-4">
              {reviewSuccessMsg && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3 rounded-md font-medium">
                  {reviewSuccessMsg}
                </div>
              )}

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-secondary mb-1">
                  Tu nombre completo
                </label>
                <input
                  type="text"
                  required
                  value={newReviewAuthor}
                  onChange={(e) => setNewReviewAuthor(e.target.value)}
                  placeholder="Ej. Sofía Ramos"
                  className="w-full bg-surface px-4 py-2.5 rounded-md border border-outline-variant/30 text-sm focus:outline-none focus:border-primary transition-all placeholder:text-secondary/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-secondary mb-1">
                    Valoración (Estrellas)
                  </label>
                  <select
                    value={newReviewRating}
                    onChange={(e) => setNewReviewRating(Number(e.target.value))}
                    className="w-full bg-surface px-3 py-2.5 rounded-md border border-outline-variant/30 text-sm focus:outline-none focus:border-primary transition-all font-semibold text-amber-600"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
                    <option value={4}>⭐⭐⭐⭐ (4)</option>
                    <option value={3}>⭐⭐⭐ (3)</option>
                    <option value={2}>⭐⭐ (2)</option>
                    <option value={1}>⭐ (1)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-secondary mb-1">
                    Servicio realizado
                  </label>
                  <select
                    value={newReviewService}
                    onChange={(e) => setNewReviewService(e.target.value)}
                    className="w-full bg-surface px-3 py-2.5 rounded-md border border-outline-variant/30 text-sm focus:outline-none focus:border-primary transition-all text-secondary"
                  >
                    <option value="">Selecciona...</option>
                    {SERVICES_DATA.map(s => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                    <option value="Otro">Otro servicio</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-secondary mb-1">
                  Tu reseña o comentario
                </label>
                <textarea
                  required
                  rows={3}
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  placeholder="Cuéntanos los detalles de tu visita..."
                  className="w-full bg-surface px-4 py-2.5 rounded-md border border-outline-variant/30 text-sm focus:outline-none focus:border-primary transition-all placeholder:text-secondary/40 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-on-primary py-3 rounded-md font-sans text-xs uppercase tracking-widest font-bold hover:bg-primary-container transition-all shadow-md shadow-primary/10 cursor-pointer"
              >
                Enviar mi opinión
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* ---------------- CONTACT SECTION ("ENCUÉNTRANOS") ---------------- */}
      <section id="contacto" className="py-20 px-5 md:px-16 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          
          {/* Info Column */}
          <div className="flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary">Establecimiento</span>
              <h2 className="font-serif font-bold text-3xl md:text-4xl text-on-surface">Encuéntranos</h2>
              <div className="w-16 h-1 bg-primary rounded-full" />
              <p className="font-sans text-sm md:text-base text-secondary leading-relaxed">
                Ven a disfrutar de una experiencia revitalizante en un espacio diseñado especialmente para cuidar de ti. Estamos en un barrio bien comunicado de Madrid con fácil aparcamiento y accesos.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-on-surface uppercase tracking-wider">Dirección</h4>
                  <p className="font-sans text-sm text-secondary mt-1 leading-relaxed">
                    Calle Adora 9<br />
                    San Fermín - Orcasur (Usera), 28026 Madrid
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-on-surface uppercase tracking-wider">Horario de Apertura</h4>
                  <p className="font-sans text-sm text-secondary mt-1 leading-relaxed">
                    <strong>Lunes a Viernes:</strong> 10:00 a 20:00 (Ininterrumpido)<br />
                    <strong>Sábados:</strong> 10:00 a 14:00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-on-surface uppercase tracking-wider">Contacto Directo</h4>
                  <p className="font-sans text-sm text-secondary mt-1 leading-relaxed">
                    Llámanos o escríbenos directamente:<br />
                    <a href="tel:+34919122914" className="hover:text-primary font-semibold transition-colors">919 12 29 14</a> | <a href="tel:+34653437840" className="hover:text-primary font-semibold transition-colors">653 43 78 40</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action triggers */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                id="btn-call-direct"
                href="tel:+34653437840"
                className="flex-1 bg-primary text-on-primary text-xs uppercase tracking-wider font-bold py-4 rounded-md inline-flex items-center justify-center gap-2 hover:bg-primary-container transition-all active:scale-95 text-center shadow-md shadow-primary/10"
              >
                <Phone className="w-4 h-4" />
                Llamar ahora
              </a>
              <a 
                id="btn-map-direct"
                href="https://maps.google.com/?q=Calle+Adora+9+Madrid" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-surface-container-high text-on-surface text-xs uppercase tracking-wider font-bold py-4 rounded-md inline-flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-all border border-outline-variant/30 active:scale-95 text-center"
              >
                <Map className="w-4 h-4" />
                Cómo llegar
              </a>
            </div>
          </div>

          {/* Minimalist styled Neighborhood Map Visual */}
          <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-sm h-64 md:h-auto flex items-center justify-center border border-outline-variant/20 relative group min-h-[300px]">
            <img 
              alt="Plano ubicación Peluquería D' Carol" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmoTwtMK_9IT7ZQ8nVARG9VZSL2qhE8-IYgnyzpb5EYWq-ahQxB3nmwKeKF4uaXQCJ0ixwR1dOn09cpoSMm28rZ00iNetggQRk_pNsVq0NTsrZcFW8s7MPrh4US9fC2c92d022_kFs2dNv0Uc_V9hoc4ZXvujyTTeYPfe0fUh-TD0M-WYcUT1ssbg7_BM829wJCIZurLz7n-wzElfUXj-kfsb-KlPYh9h99a80_OroT2VQ2JCmF9g" 
            />
            {/* Soft overlay action trigger */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all flex items-center justify-center">
              <a 
                id="btn-overlay-google-maps"
                href="https://maps.google.com/?q=Calle+Adora+9+Madrid"
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/95 backdrop-blur-sm px-5 py-3 rounded-full shadow-lg font-sans text-xs uppercase tracking-wider font-bold text-primary border border-primary/20 hover:scale-105 transition-all"
              >
                Abrir en Google Maps
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ---------------- INTERACTIVE BOOKING WIZARD MODAL ---------------- */}
      <AnimatePresence>
        {isBookingModalOpen && (
          <motion.div 
            id="booking-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div 
              id="booking-modal-card"
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-lg w-full rounded-xl shadow-2xl overflow-hidden flex flex-col relative max-h-[90vh]"
            >
              
              {/* Header */}
              <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-lowest">
                <div>
                  <h3 className="font-serif font-bold text-xl text-on-surface">
                    {bookingStep === 5 ? "Mis Citas Guardadas" : "Reservar Cita"}
                  </h3>
                  {bookingStep <= 3 && (
                    <p className="text-xs text-secondary mt-1">
                      Paso {bookingStep} de 3 — {bookingStep === 1 ? "Seleccionar servicio" : bookingStep === 2 ? "Fecha y hora" : "Tus datos"}
                    </p>
                  )}
                </div>
                <button 
                  id="btn-close-booking-modal"
                  onClick={() => setIsBookingModalOpen(false)}
                  className="p-1 rounded-full hover:bg-surface-container text-secondary"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Steps Progress Bar */}
              {bookingStep <= 3 && (
                <div className="w-full h-1 bg-surface-container">
                  <div 
                    className="h-full bg-primary transition-all duration-300" 
                    style={{ width: `${(bookingStep / 3) * 100}%` }}
                  />
                </div>
              )}

              {/* Main Content Area (Scrollable if overflowing) */}
              <div className="p-6 overflow-y-auto flex-grow">
                
                {/* STEP 1: SELECT SERVICE */}
                {bookingStep === 1 && (
                  <div className="space-y-4">
                    <p className="text-xs text-secondary mb-2 font-medium">
                      Elige el servicio de estética o peluquería boutique que deseas realizarte:
                    </p>
                    <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                      {SERVICES_DATA.map((service) => (
                        <div
                          key={service.id}
                          id={`booking-service-opt-${service.id}`}
                          onClick={() => setSelectedService(service)}
                          className={`p-4 rounded-lg border-2 text-left cursor-pointer transition-all flex items-center justify-between ${
                            selectedService?.id === service.id 
                              ? "bg-primary-fixed border-primary" 
                              : "bg-surface border-outline-variant/30 hover:border-primary-fixed-dim"
                          }`}
                        >
                          <div className="flex gap-3 items-center">
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                              {renderIcon(service.icon)}
                            </div>
                            <div>
                              <h4 className="font-sans font-bold text-sm text-on-surface">{service.name}</h4>
                              <p className="text-[11px] text-secondary line-clamp-1 mt-0.5">{service.description}</p>
                            </div>
                          </div>
                          <span className="font-sans font-bold text-xs text-primary shrink-0 ml-2">
                            {service.price}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        id="btn-step1-next"
                        disabled={!selectedService}
                        onClick={() => setBookingStep(2)}
                        className="bg-primary text-on-primary disabled:opacity-50 px-6 py-3 rounded-md font-sans text-xs uppercase tracking-widest font-bold hover:bg-primary-container transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        Siguiente paso
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: SELECT DATE & TIME */}
                {bookingStep === 2 && (
                  <div className="space-y-5">
                    {/* Date select */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-secondary mb-2">
                        1. Elige una fecha
                      </label>
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split("T")[0]}
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full bg-surface px-4 py-3 rounded-md border border-outline-variant/30 text-sm focus:outline-none focus:border-primary transition-all font-semibold"
                      />
                    </div>

                    {/* Time slot picker */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-secondary mb-2">
                        2. Elige un horario disponible
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {TIME_SLOTS.map((time) => (
                          <button
                            key={time}
                            type="button"
                            id={`booking-time-opt-${time}`}
                            onClick={() => setSelectedTime(time)}
                            className={`py-2.5 rounded-lg text-xs font-semibold tracking-wider transition-all border cursor-pointer ${
                              selectedTime === time 
                                ? "bg-primary text-white border-primary shadow-sm" 
                                : "bg-surface text-secondary border-outline-variant/20 hover:border-primary-fixed-dim"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Navigation buttons */}
                    <div className="pt-4 flex justify-between">
                      <button
                        id="btn-step2-back"
                        onClick={() => setBookingStep(1)}
                        className="text-secondary hover:text-primary text-xs uppercase tracking-widest font-bold cursor-pointer"
                      >
                        Atrás
                      </button>

                      <button
                        id="btn-step2-next"
                        disabled={!selectedDate || !selectedTime}
                        onClick={() => setBookingStep(3)}
                        className="bg-primary text-on-primary disabled:opacity-50 px-6 py-3 rounded-md font-sans text-xs uppercase tracking-widest font-bold hover:bg-primary-container transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        Siguiente paso
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: CLIENT DETAILS */}
                {bookingStep === 3 && (
                  <form onSubmit={handleConfirmBooking} className="space-y-4">
                    <p className="text-xs text-secondary leading-relaxed mb-4">
                      Estás reservando <strong>{selectedService?.name}</strong> para el <strong>{selectedDate}</strong> a las <strong>{selectedTime} hs</strong>. Introduce tus datos de contacto para finalizar.
                    </p>

                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-secondary mb-1">
                        Tu Nombre Completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Ej. Sofía Ramos"
                        className="w-full bg-surface px-4 py-2.5 rounded-md border border-outline-variant/30 text-sm focus:outline-none focus:border-primary transition-all placeholder:text-secondary/40"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-secondary mb-1">
                        Número de Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="Ej. 653 43 78 40"
                        className="w-full bg-surface px-4 py-2.5 rounded-md border border-outline-variant/30 text-sm focus:outline-none focus:border-primary transition-all placeholder:text-secondary/40"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-secondary mb-1">
                        Comentarios / Preferencias (Opcional)
                      </label>
                      <textarea
                        rows={2}
                        value={clientComments}
                        onChange={(e) => setClientComments(e.target.value)}
                        placeholder="Dinos si tienes alguna preferencia de color, largo, alergias..."
                        className="w-full bg-surface px-4 py-2.5 rounded-md border border-outline-variant/30 text-sm focus:outline-none focus:border-primary transition-all placeholder:text-secondary/40 resize-none"
                      />
                    </div>

                    {/* Navigation buttons */}
                    <div className="pt-4 flex justify-between items-center">
                      <button
                        type="button"
                        id="btn-step3-back"
                        onClick={() => setBookingStep(2)}
                        className="text-secondary hover:text-primary text-xs uppercase tracking-widest font-bold cursor-pointer"
                      >
                        Atrás
                      </button>

                      <button
                        type="submit"
                        className="bg-primary text-on-primary px-6 py-3 rounded-md font-sans text-xs uppercase tracking-widest font-bold hover:bg-primary-container transition-all cursor-pointer flex items-center gap-1.5 shadow-md shadow-primary/10"
                      >
                        Confirmar cita
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 4: SUCCESS & WHATSAPP REDIRECT */}
                {bookingStep === 4 && appointments.length > 0 && (
                  <div className="text-center py-6 space-y-6">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif font-bold text-2xl text-on-surface">¡Solicitud recibida!</h3>
                      <p className="font-sans text-sm text-secondary max-w-sm mx-auto leading-relaxed">
                        Hemos guardado tu cita de <strong>{appointments[0].serviceName}</strong> en el sistema local para el <strong>{appointments[0].date}</strong> a las <strong>{appointments[0].time} hs</strong>.
                      </p>
                    </div>

                    <div className="bg-primary-fixed/30 p-4 rounded-lg text-xs text-secondary max-w-sm mx-auto leading-relaxed border border-outline-variant/30">
                      ⚠️ <strong>MUY IMPORTANTE:</strong> Para garantizar tu turno, por favor envía la solicitud a nuestro canal de WhatsApp para que podamos confirmarla de inmediato.
                    </div>

                    <div className="flex flex-col gap-3 pt-4">
                      <a
                        id="btn-whatsapp-confirm"
                        href={getWhatsAppLink(appointments[0])}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25D366] hover:bg-[#20ba59] text-white py-3.5 rounded-md font-bold text-xs uppercase tracking-widest inline-flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20 transition-all cursor-pointer"
                      >
                        <MessageSquare className="w-5 h-5 fill-current" />
                        Enviar WhatsApp para confirmar
                      </a>

                      <button
                        id="btn-close-and-finish"
                        onClick={() => {
                          setIsBookingModalOpen(false);
                          // Reset states
                          setSelectedService(null);
                          setSelectedDate("");
                          setSelectedTime("");
                          setClientName("");
                          setClientPhone("");
                          setClientComments("");
                        }}
                        className="text-secondary hover:text-primary text-xs uppercase tracking-widest font-bold cursor-pointer py-2"
                      >
                        Ver página principal
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 5: SAVED APPOINTMENTS LIST */}
                {bookingStep === 5 && (
                  <div className="space-y-4">
                    <p className="text-xs text-secondary leading-relaxed">
                      Aquí tienes el historial de tus solicitudes de cita guardadas localmente en este navegador:
                    </p>

                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                      {appointments.length === 0 ? (
                        <div className="text-center py-8 text-secondary italic text-xs">
                          No tienes citas guardadas.
                        </div>
                      ) : (
                        appointments.map((app) => (
                          <div 
                            key={app.id} 
                            id={`saved-app-card-${app.id}`}
                            className="bg-surface p-4 rounded-lg border border-outline-variant/20 flex flex-col justify-between gap-3 text-left"
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="text-[10px] uppercase font-bold text-primary tracking-wider">
                                  {app.status === "confirmada" ? "✓ Confirmada" : "● Pendiente Confirmación"}
                                </span>
                                <h4 className="font-sans font-bold text-sm text-on-surface mt-0.5">{app.serviceName}</h4>
                                <p className="text-xs text-secondary mt-1">
                                  📅 {app.date} a las {app.time} hs
                                </p>
                              </div>
                              <button
                                id={`btn-delete-appointment-${app.id}`}
                                onClick={() => {
                                  if (confirm("¿Estás seguro de que deseas cancelar esta solicitud?")) {
                                    const updated = appointments.filter(a => a.id !== app.id);
                                    setAppointments(updated);
                                    localStorage.setItem("dcarol_appointments", JSON.stringify(updated));
                                  }
                                }}
                                className="text-secondary hover:text-red-600 p-1 rounded hover:bg-surface-container transition-colors"
                                title="Cancelar reserva"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="flex gap-2 justify-end pt-2 border-t border-outline-variant/10">
                              <a
                                href={getWhatsAppLink(app)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#25D366] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded flex items-center gap-1 hover:bg-[#20ba59] transition-all"
                              >
                                Reenviar WhatsApp
                              </a>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="pt-4 flex justify-between items-center">
                      <button
                        onClick={() => {
                          setSelectedService(SERVICES_DATA[0]);
                          setBookingStep(1);
                        }}
                        className="text-primary hover:text-primary-container text-xs uppercase tracking-widest font-bold cursor-pointer"
                      >
                        + Reservar otra cita
                      </button>
                      <button
                        onClick={() => setIsBookingModalOpen(false)}
                        className="bg-secondary text-white px-5 py-2.5 rounded text-xs uppercase tracking-widest font-semibold hover:bg-secondary/90"
                      >
                        Cerrar
                      </button>
                    </div>
                  </div>
                )}

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- FLOATING WHATSAPP BUTTON ---------------- */}
      <a 
        id="floating-whatsapp-widget"
        href="https://wa.me/34653437840" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform z-30"
        title="Escríbenos por WhatsApp"
      >
        <MessageSquare className="w-7 h-7 fill-current" />
      </a>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="bg-surface-container-low border-t border-outline-variant/20 pt-16 pb-12 px-5 md:px-16 text-left relative overflow-hidden">
        {/* Subtle background decoration pink highlight */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/3 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/2 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 pb-12 border-b border-outline-variant/15">
          
          {/* Column 1: Logo & Tagline */}
          <div className="flex flex-col gap-5">
            {/* Logo display area requested by the user */}
            <div className="relative group/footer-logo inline-block self-start">
              {logoUrl ? (
                <div className="h-16 flex items-center justify-start overflow-hidden rounded-lg bg-white p-2 border border-outline-variant/30 shadow-sm transition-all group-hover/footer-logo:border-primary/50">
                  <img 
                    src={logoUrl} 
                    alt="Logo Peluquería D' Carol" 
                    className="max-h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                /* Standard premium vector logo fallback */
                <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm px-4 py-3 rounded-xl border border-outline-variant/25 shadow-sm transition-all group-hover/footer-logo:border-primary/40 group-hover/footer-logo:bg-white/80">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 text-primary">
                    <Scissors className="w-4.5 h-4.5 rotate-45" />
                  </div>
                  <div>
                    <div className="font-serif font-bold text-base text-primary tracking-widest leading-none">D' CAROL</div>
                    <div className="text-[8px] text-secondary font-semibold uppercase tracking-[0.2em] mt-0.5">Estilistas</div>
                  </div>
                </div>
              )}
              {/* Floating micro edit button to prompt logo customization */}
              <button
                onClick={() => setIsLogoModalOpen(true)}
                className="absolute -top-2 -right-2 bg-primary hover:bg-primary-container text-white p-1 rounded-full shadow-md transition-all hover:scale-110 active:scale-95 cursor-pointer flex items-center justify-center"
                title="Personalizar Logo"
              >
                <Sparkles className="w-3 h-3" />
              </button>
            </div>

            <p className="font-sans text-xs text-secondary/90 leading-relaxed max-w-sm">
              Tu salón boutique de confianza en el corazón de Madrid. Especialistas en coloración avanzada, corte de tendencia, tratamientos capilares orgánicos y manicura artística. 
            </p>

            <button
              onClick={() => setIsLogoModalOpen(true)}
              className="text-[10px] uppercase font-bold tracking-wider text-primary hover:text-primary-container inline-flex items-center gap-1.5 transition-colors text-left self-start"
            >
              <Sparkles className="w-3 h-3" />
              Subir tu propio logotipo
            </button>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="flex flex-col gap-4">
            <h3 className="font-serif font-bold text-sm text-on-surface uppercase tracking-wider border-l-2 border-primary pl-2.5">
              Navegación
            </h3>
            <nav id="footer-nav" className="flex flex-col gap-3 text-xs text-secondary font-medium">
              <button onClick={() => scrollToSection("servicios")} className="hover:text-primary transition-colors text-left cursor-pointer flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-primary/40" /> Servicios Boutique
              </button>
              <button onClick={() => scrollToSection("galeria")} className="hover:text-primary transition-colors text-left cursor-pointer flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-primary/40" /> Galería de Estilos
              </button>
              <button onClick={() => scrollToSection("salon")} className="hover:text-primary transition-colors text-left cursor-pointer flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-primary/40" /> Nuestro Salón
              </button>
              <button onClick={() => scrollToSection("resenas")} className="hover:text-primary transition-colors text-left cursor-pointer flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-primary/40" /> Opiniones de Clientes
              </button>
              <button onClick={() => scrollToSection("contacto")} className="hover:text-primary transition-colors text-left cursor-pointer flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-primary/40" /> Ubicación y Contacto
              </button>
            </nav>
          </div>

          {/* Column 3: Schedule & Open Indicator */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-sm text-on-surface uppercase tracking-wider border-l-2 border-primary pl-2.5">
                Horario
              </h3>
              {/* Dynamic open status badge for immersive high-end feel */}
              {isSalonOpenCurrently() ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[9px] font-bold tracking-wider uppercase animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Abierto
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[9px] font-bold tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Cerrado
                </span>
              )}
            </div>

            <div className="space-y-3 text-xs text-secondary leading-relaxed">
              <div className="flex justify-between items-center pb-1.5 border-b border-outline-variant/10">
                <span className="font-semibold">Lunes a Viernes</span>
                <span className="text-on-surface">10:00 – 20:00 hs</span>
              </div>
              <div className="flex justify-between items-center pb-1.5 border-b border-outline-variant/10">
                <span className="font-semibold">Sábados</span>
                <span className="text-on-surface">09:30 – 15:00 hs</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-secondary/60">Domingos</span>
                <span className="text-primary/70 font-medium italic">Cerrado</span>
              </div>
              <p className="text-[10px] text-secondary/70 italic mt-2">
                * Recomendamos reservar cita con antelación por WhatsApp o directamente en la web.
              </p>
            </div>
          </div>

          {/* Column 4: Location, Contact & Social Media requested */}
          <div className="flex flex-col gap-4">
            <h3 className="font-serif font-bold text-sm text-on-surface uppercase tracking-wider border-l-2 border-primary pl-2.5">
              Contacto y Redes
            </h3>
            
            <div className="space-y-2 text-xs text-secondary leading-relaxed">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Calle Adora 9, San Fermín - Orcasur, 28026 Madrid.</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>919 12 29 14 / 653 43 78 40</span>
              </p>
            </div>

            {/* Social media icons requested by the user */}
            <div className="pt-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-secondary/70 block mb-2.5">Síguenos en Redes</span>
              <div className="flex items-center gap-3">
                {/* TikTok */}
                <a 
                  id="footer-social-tiktok"
                  href="https://www.tiktok.com/@peluqueria_dcarol" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white border border-outline-variant/30 flex items-center justify-center text-on-surface hover:text-white hover:bg-black hover:border-black transition-all hover:-translate-y-0.5 shadow-sm"
                  title="Síguenos en TikTok"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.94-1.74-.22-.2-.41-.43-.61-.65-.01 2.3-.01 4.59-.01 6.89-.04 2.87-1.39 5.8-3.95 7.15-2.11 1.14-4.75 1.25-6.93.31-2.99-1.21-4.99-4.39-4.63-7.65.26-3.08 2.6-5.78 5.66-6.2 1.13-.16 2.27-.03 3.33.37-.01 1.4-.01 2.8-.01 4.2-1-.44-2.15-.49-3.14-.02-1.28.58-2.09 1.95-2.02 3.35.08 1.83 1.66 3.37 3.49 3.29 1.84-.04 3.25-1.63 3.19-3.46-.01-5.11-.01-10.22 0-15.33z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a 
                  id="footer-social-instagram"
                  href="https://www.instagram.com/peluqueriadcarol/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white border border-outline-variant/30 flex items-center justify-center text-on-surface hover:text-white hover:bg-gradient-to-tr hover:from-yellow-500 hover:via-pink-500 hover:to-purple-600 hover:border-transparent transition-all hover:-translate-y-0.5 shadow-sm"
                  title="Síguenos en Instagram"
                >
                  <Instagram className="w-4.5 h-4.5" />
                </a>

                {/* WhatsApp */}
                <a 
                  id="footer-social-whatsapp"
                  href="https://wa.me/34653437840" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white border border-outline-variant/30 flex items-center justify-center text-on-surface hover:text-white hover:bg-[#25D366] hover:border-[#25D366] transition-all hover:-translate-y-0.5 shadow-sm"
                  title="Contacto directo por WhatsApp"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5">
                    <path d="M12.012 2C6.48 2 2.004 6.48 2.004 12c0 1.908.532 3.744 1.54 5.344L2.012 22l4.808-1.252C8.36 21.436 10.15 22 12.012 22c5.532 0 10.008-4.48 10.008-10s-4.48-10-10.008-10zm6.192 14.156c-.252.712-1.248 1.304-1.724 1.388-.464.088-.936.144-1.504-.156-.408-.216-1.144-.456-2.22-.924-4.32-1.876-7.076-6.196-7.292-6.484-.216-.288-1.748-2.316-1.748-4.412 0-2.1 1.096-3.136 1.488-3.54.392-.404.864-.504 1.152-.504.288 0 .576.012.828.024.264.012.612-.108.96.72.36.864 1.224 3.012 1.332 3.228.108.216.18.468.036.756-.144.288-.312.468-.54.732-.228.264-.48.588-.684.792-.228.228-.468.48-.204.936.264.456 1.176 1.944 2.52 3.144 1.728 1.544 3.18 2.028 3.632 2.244.452.216.72.18.984-.12.264-.3.12-.66.24-.864.12-.204.3-.168.516-.096.216.072 1.368.648 1.604.768.236.12.392.18.452.288.06.108.06.624-.192 1.336z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[11px] text-secondary/70">
            © {new Date().getFullYear()} Peluquería D' Carol. Todos los derechos reservados. Madrid, España.
          </p>
          <p className="text-[10px] text-secondary/50 tracking-wider uppercase font-medium">
            Diseño Profesional & Boutique
          </p>
        </div>
      </footer>

      {/* ---------------- LOGO CONFIGURATION MODAL ---------------- */}
      <AnimatePresence>
        {isLogoModalOpen && (
          <motion.div 
            id="logo-config-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsLogoModalOpen(false)}
          >
            <motion.div 
              id="logo-config-container"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/30 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-outline-variant/20 flex items-center justify-between bg-surface-container-low">
                <div>
                  <h3 className="font-serif font-bold text-lg text-on-surface">Subir logotipo</h3>
                  <p className="text-xs text-secondary mt-0.5">Personaliza el logo de la Peluquería D' Carol</p>
                </div>
                <button 
                  onClick={() => setIsLogoModalOpen(false)}
                  className="p-1 rounded-full hover:bg-surface-container text-secondary"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Current logo preview */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider block">Vista Previa Actual</span>
                  <div className="h-32 rounded-xl bg-surface-container-low border border-dashed border-outline-variant/50 flex items-center justify-center p-4 overflow-hidden">
                    {logoUrl ? (
                      <div className="relative group max-h-full">
                        <img 
                          src={logoUrl} 
                          alt="Previsualización logo" 
                          className="max-h-24 object-contain"
                          referrerPolicy="no-referrer"
                        />
                        <button
                          onClick={handleResetLogo}
                          className="absolute -top-2 -right-2 bg-red-600 hover:bg-red-700 text-white p-1 rounded-full shadow-lg transition-transform hover:scale-110"
                          title="Eliminar logo personalizado"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="text-center text-secondary/60 text-xs">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 text-primary mx-auto mb-2">
                          <Scissors className="w-5 h-5 rotate-45" />
                        </div>
                        <p className="font-serif font-bold text-sm text-primary">D' CAROL (Por Defecto)</p>
                        <p className="text-[10px] mt-1">Usando vector premium integrado</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Option 1: File Upload */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider block">Opción 1: Subir Archivo de Imagen</span>
                  <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-outline-variant/40 rounded-xl cursor-pointer bg-surface hover:bg-surface-container transition-colors p-4">
                    <div className="flex flex-col items-center justify-center pt-2 pb-2 text-center">
                      <Sparkles className="w-6 h-6 text-primary mb-1.5 animate-pulse" />
                      <p className="text-xs text-on-surface font-semibold">Selecciona o arrastra una imagen</p>
                      <p className="text-[10px] text-secondary mt-0.5">Soporta PNG, JPG, SVG o GIF</p>
                    </div>
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*" 
                      onChange={handleLogoFileChange}
                    />
                  </label>
                </div>

                {/* Option 2: Image URL */}
                <form onSubmit={handleLogoUrlSubmit} className="space-y-2">
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider block">Opción 2: Pegar Enlace del Logotipo</span>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      placeholder="https://ejemplo.com/mi-logo.png"
                      value={logoInputUrl}
                      onChange={(e) => setLogoInputUrl(e.target.value)}
                      className="flex-1 text-xs border border-outline-variant/50 rounded-lg px-3 py-2.5 focus:outline-none focus:border-primary bg-surface"
                    />
                    <button
                      type="submit"
                      className="bg-primary hover:bg-primary-container text-white px-4 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all"
                    >
                      Aplicar
                    </button>
                  </div>
                </form>
              </div>

              <div className="p-4 bg-surface-container-low border-t border-outline-variant/15 flex justify-between items-center">
                {logoUrl && (
                  <button
                    onClick={handleResetLogo}
                    className="text-red-600 hover:text-red-700 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Restablecer por defecto
                  </button>
                )}
                <button
                  onClick={() => setIsLogoModalOpen(false)}
                  className="ml-auto bg-secondary hover:bg-secondary/95 text-white px-5 py-2 rounded-lg text-xs font-semibold uppercase tracking-widest"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
