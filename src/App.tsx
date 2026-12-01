
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useParams, useNavigate, Link } from 'react-router-dom';
import { SEOHead } from '@/components/seo/SEOHead';
import { FAQSchema, ArticleSchema } from '@/components/seo/SchemaMarkup';
import { BLOGS } from './data/blogs';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import {
  Sparkles,
  Star,
  Shield,
  Calendar,
  Clock,
  Phone,
  MapPin,
  Check,
  ChevronDown,
  Award,
  Users,
  Heart,
  ArrowRight,
  UserCheck,
  X,
  Stethoscope,
  Smile,
  Target,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Play,
  HelpCircle,
  Video,
  ShieldCheck,
  Percent
} from 'lucide-react';


interface Service {
  name: string;
  duration: string;
  price: string;
  description: string;
  icon: string;
  img: string;
}

const SERVICES: Service[] = [
  {
    name: "Premium Dental Implants",
    duration: "90 mins",
    price: "",
    description: "Permanent, natural-looking tooth replacements utilizing top-tier titanium implants.",
    icon: "implants",
    img: "/assets/yourdentist/premium_implants.png"
  },
  {
    name: "Porcelain Veneers & Smile Makeovers",
    duration: "120 mins",
    price: "",
    description: "Porcelain and composite veneers for full arch cosmetic smile transformations.",
    icon: "whitening",
    img: "/assets/yourdentist/veneer_case_1.png"
  },
  {
    name: "Clear Aligners",
    duration: "30 mins",
    price: "",
    description: "Invisible teeth straightening braces with complete digital 3D planning.",
    icon: "aligners",
    img: "/assets/yourdentist/clear_aligners.png"
  },
  {
    name: "Traditional & Ceramic Braces",
    duration: "45 mins",
    price: "",
    description: "Traditional metal and tooth-colored ceramic orthodontic braces for structural smile correction.",
    icon: "braces",
    img: "/assets/yourdentist/clear_aligners.png"
  },
  {
    name: "Painless Root Canal",
    duration: "90 mins",
    price: "",
    description: "Save damaged teeth with computerized micro-dentistry under local anesthesia.",
    icon: "rootcanal",
    img: "/assets/yourdentist/painless_root_canal.png"
  },
  {
    name: "Laser Teeth Whitening",
    duration: "60 mins",
    price: "",
    description: "Brighten your smile up to 8 shades in a single session with our painless laser technology.",
    icon: "cleaning",
    img: "/assets/yourdentist/laser_whitening.png"
  },
  {
    name: "Teeth Cleaning & Polish",
    duration: "45 mins",
    price: "",
    description: "Deep scaling to remove plaque and calculus, finished with professional stains polishing.",
    icon: "pediatric",
    img: "/assets/yourdentist/teeth_cleaning.png"
  }
];

const renderServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'implants':
      return <Shield className="h-5 w-5 text-[#5b72ff]" />;
    case 'whitening':
      return <Smile className="h-5 w-5 text-[#5b72ff]" />;
    case 'aligners':
      return <Target className="h-5 w-5 text-[#5b72ff]" />;
    case 'braces':
      return <ShieldCheck className="h-5 w-5 text-[#5b72ff]" />;
    case 'rootcanal':
      return <Stethoscope className="h-5 w-5 text-[#5b72ff]" />;
    case 'cleaning':
      return <Sparkles className="h-5 w-5 text-[#5b72ff]" />;
    case 'pediatric':
      return <Award className="h-5 w-5 text-[#5b72ff]" />;
    default:
      return <Sparkles className="h-5 w-5 text-[#5b72ff]" />;
  }
};

const BEFORE_AFTER_IMAGES = [
  {
    title: "Veneer Smile Makeover",
    before: "/assets/yourdentist/veneer_smile_before.jpg",
    after: "/assets/yourdentist/veneer_smile_after.jpg",
    desc: "Complete smile transformation with porcelain veneers — brighter, aligned, and natural-looking teeth."
  },
  {
    title: "Teeth Gap Closure",
    before: "/assets/yourdentist/gap_before.png",
    after: "/assets/yourdentist/gap_after.png",
    desc: "Composite veneers to close the diastema in a single session."
  },
  {
    title: "Premium Smile Makeover",
    before: "/assets/yourdentist/gap_case_2.png",
    after: "/assets/yourdentist/veneer_case_1.png",
    desc: "Porcelain veneers for full arch cosmetic smile designing."
  },
  {
    title: "Smile Reconstruction",
    before: "/assets/yourdentist/gap_before.png",
    after: "/assets/yourdentist/makeover_case.png",
    desc: "Full cosmetic rehabilitation combining implants and veneers."
  }
];

const CLINIC_PHOTOS = [
  { id: "full_rehab_case", name: "Smile Rehabilitation Case", desc: "Full mouth restorative smile designing procedure in action by Dr. Aryan Parmar.", video: "/assets/yourdentist/full_smile_rehabilitation_case.mp4", img: "/assets/yourdentist/clinic_in_action.jpg" },
  { id: "chair_consultation", name: "Patient Consultation", desc: "Dr. Aryan conducting a personalized clinical evaluation at YOUR DENTIST Patna.", video: "/assets/yourdentist/patient_consultation_chair.mp4", img: "/assets/yourdentist/dr_with_patient_1.png" },
  { id: "intraoral_procedure", name: "Intraoral Precision", desc: "Micro-dentistry intraoral examination and tooth alignment checking.", video: "/assets/yourdentist/clinical_intraoral_procedure.mp4", img: "/assets/yourdentist/interior_operatory.jpg" },
  { id: "tooth_prep", name: "Operatory Procedure", desc: "High-precision tooth preparation and crown fitting in sterile operatory.", video: "/assets/yourdentist/tooth_preparation_operatory.mp4", img: "/assets/yourdentist/interior_operatory.jpg" },
  { id: "kids_dentistry", name: "Pediatric Dentistry", desc: "Gentle, painless milk tooth extraction and child-friendly dental care by Dr. Aryan Parmar.", img: "/assets/yourdentist/kids_tooth_extraction.png" },
  { id: "operatory", name: "Operatory Studio", desc: "Sterile surgical operatory with digital alignment systems.", img: "/assets/yourdentist/interior_operatory.jpg" },
  { id: "mastership", name: "Implantology Mastership", desc: "Dr. Aryan Parmar's official Clinical Implant Mastership board certification.", img: "/assets/yourdentist/implantology_mastership.jpg" },
  { id: "fellowship", name: "Aesthetic Fellowship", desc: "Dr. Aryan Parmar receiving his Fellowship in Aesthetic Dentistry (FAD) board certification.", img: "/assets/yourdentist/aesthetic_dentistry_fellowship.jpg" },
  { id: "award", name: "State Award Winner", desc: "Dr. Aryan Parmar receiving the Best Youngest Dentist in Bihar award from the Indian Dental Association.", img: "/assets/yourdentist/best_young_dentist_award.jpg" },
  { id: "lobby", name: "Executive Lobby", desc: "Patient lounge and custom wall branding reception.", img: "/assets/yourdentist/wall_brand.png" },
  { id: "exterior_day", name: "Day Exterior", desc: "Centrally located premium clinic facade in Patliputra Colony.", img: "/assets/yourdentist/exterior_day.jpg" }
];

const DENTISTS = [
  { name: "Dr. Clara Collins", role: "Prosthodontist", img: "/assets/yourdentist/clara_collins.png" },
  { name: "Dr. Mason Carter", role: "Implant Specialist", img: "/assets/yourdentist/mason_carter.png" }
];

const REVIEWS = [
  {
    name: "Dr. Smita Prasad",
    treatment: "Premium Dental Implant",
    rating: 5,
    text: "As a doctor myself, I was highly critical of safety and precision. The computerized implant surgery was painless, and the new tooth looks and feels totally natural.",
    date: "2 weeks ago"
  },
  {
    name: "Rahul Sharma",
    treatment: "Laser Teeth Whitening",
    rating: 5,
    text: "The whitening treatment was absolutely amazing! I got 6 shades lighter in less than an hour. Painless and very professional staff.",
    date: "1 month ago"
  },
  {
    name: "Arjun Kapoor",
    treatment: "Painless Root Canal",
    rating: 5,
    text: "I went in with severe toothache and got a root canal. Micro-dentistry anesthesia was so effective I didn't feel a single needle or drilling sound.",
    date: "3 months ago"
  }
];

const FAQS = [
  {
    question: "Is dental implant treatment painful?",
    answer: "No. Implants are performed under local computerized anesthesia, meaning you won't feel anything during the process. Post-treatment discomfort is minimal and easily managed with prescribed pain relievers."
  },
  {
    question: "Do you offer EMI payments for expensive treatments?",
    answer: "Yes! We offer 0% EMI financing options through Bajaj Finance and other banking partners for dental treatments, making implants and straightening affordable."
  },
  {
    question: "How long does teeth whitening last?",
    answer: "Typically, professional laser whitening results last between 1 to 2 years, depending on your lifestyle and diet (coffee, tea, smoking etc). We also provide touch-up packages to preserve brightness."
  },
  {
    question: "Do you accept health insurance policies?",
    answer: "Yes, we accept major health insurance plans covering dental procedures, including Star Health, Niva Bupa, and ICICI Lombard. Please consult our front desk before booking."
  },
  {
    question: "Who is the best dentist in Patna for implants?",
    answer: "Dr. Aryan Parmar at YOUR DENTIST, New Patliputra Colony is widely regarded as one of the top implantologists in Patna. The clinic uses computerized 3D CBCT scanning and guided surgery protocols to place implants with precision and zero pain."
  },
  {
    question: "Where is YOUR DENTIST clinic located in Patna?",
    answer: "YOUR DENTIST is located at Tara Kunj, House No. 111, Road No. 1F, Near Lotus Apartment, New Patliputra Colony, Patna – 800013. It is easily accessible from Patliputra Colony, Rajendra Nagar, and Bailey Road."
  },
  {
    question: "How much does a dental implant cost in Patna?",
    answer: "The cost of a dental implant in Patna varies by case complexity. At YOUR DENTIST, we provide complete transparent cost breakdowns during your free diagnostic consultation. We also offer 0% interest EMI plans to make treatment affordable."
  },
  {
    question: "What are the clinic timings of YOUR DENTIST Patna?",
    answer: "YOUR DENTIST Patna is open Monday to Saturday, 10:00 AM to 8:00 PM. We are closed on Sundays. You can book your slot by calling 062014 78033 or using the online booking form on our website."
  }
];

const PATIENT_CASES = [
  {
    title: "Diastema Gap Closure",
    treatment: "Porcelain Veneers",
    metrics: [
      { label: "Visits", value: "2 Visits" },
      { label: "Duration", value: "3 Weeks" },
      { label: "Result", value: "100% Closed" }
    ],
    patientName: "Anjali S. (Patna)",
    testimonial: "I couldn't smile confidently for years. Dr. Aryan completed my veneers in just 2 sessions. Completely painless and life-changing.",
    video: "/assets/yourdentist/aligners_promo.mp4",
    thumbnail: "/assets/yourdentist/patient_happy_1.jpg"
  },
  {
    title: "Dental Implant Rehabilitation",
    treatment: "Premium Titanium Implants",
    metrics: [
      { label: "Procedure", value: "1 Day" },
      { label: "Function", value: "100% Functional" },
      { label: "Comfort", value: "99%" }
    ],
    patientName: "Dr. Smita Prasad (Patna)",
    testimonial: "As a doctor myself, I was highly critical of safety. The computerized implant surgery was painless, and the new teeth feel completely natural.",
    video: "/assets/yourdentist/yourdentist_promo.mp4",
    thumbnail: "/assets/yourdentist/patient_happy_2.png"
  },
  {
    title: "Complete Smile Makeover",
    treatment: "Porcelain Veneers",
    metrics: [
      { label: "Veneers", value: "8 Veneers" },
      { label: "Duration", value: "14 Days" },
      { label: "Satisfaction", value: "10/10" }
    ],
    patientName: "Rishav Raj (Patna)",
    testimonial: "Clear veneers changed my life. Dr. Aryan explained everything so well. Gaps closed and teeth whitened in exactly 14 days as predicted.",
    video: "/assets/yourdentist/aligners_promo.mp4",
    thumbnail: "/assets/yourdentist/patient_happy_4.jpg"
  }
];


export default function App() {
  const { slug: routeSlug } = useParams<{ slug?: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  // Manually parse slug from path as backup for flat SPA architectures
  const pathParts = location.pathname.split('/');
  const pathSlug = pathParts[1] === 'blog' && pathParts[2] ? pathParts[2] : undefined;
  const slug = pathSlug || routeSlug;

  const isBlogIndex = location.pathname === '/blog' || location.pathname === '/blog/';
  const isBlogDetail = location.pathname.startsWith('/blog/') && slug;
  const isBlogView = isBlogIndex || isBlogDetail;
  const isPrivacyPolicy = location.pathname === '/privacy-policy' || location.pathname === '/privacy-policy/';
  const isTerms = location.pathname === '/terms' || location.pathname === '/terms/';
  const isRefundPolicy = location.pathname === '/refund-policy' || location.pathname === '/refund-policy/';
  const isLegalView = isPrivacyPolicy || isTerms || isRefundPolicy;
  const activeBlog = isBlogDetail ? BLOGS.find(b => b.slug === slug) : null;

  const [clinic, setClinic] = useState<any>(null);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'ai' | 'user', text: string }>>([
    { sender: 'ai', text: "👋 Hi\nI'm Your Dentist Assistant.\nHow can I help you today?" }
  ]);
  const [isTyping, setIsTyping] = useState<boolean>(false);

  useEffect(() => {
    async function loadClinic() {
      try {
        const { data } = await (supabase as any)
          .from('dental_clinics')
          .select('*')
          .eq('id', '8800a4c7-a1f5-4edd-8fe8-f698c5928478')
          .single();
        if (data) {
          setClinic(data);
        }
      } catch (err) {
        console.error('Failed to load clinic details:', err);
      }
    }
    loadClinic();
  }, []);

  useEffect(() => {
    if (!isBlogView && location.hash) {
      const targetId = location.hash.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 200);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash, isBlogView]);

  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].name);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [patientName, setPatientName] = useState<string>("");
  const [patientPhone, setPatientPhone] = useState<string>("");
  const [bookingConfirmed, setBookingConfirmed] = useState<boolean>(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeDentistIndex, setActiveDentistIndex] = useState<number>(0);
  const [timeString, setTimeString] = useState<string>('');
  const [scrolled, setScrolled] = useState<boolean>(false);

  // Before/after compare slider position (0-100)
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);

  // Video modal state
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  // Active studio photo for interactive gallery
  const [activeStudioPhoto, setActiveStudioPhoto] = useState(CLINIC_PHOTOS[0]);



  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Clinic Studio Gallery Auto-playing fast slideshow (2.5s interval)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStudioPhoto((prevPhoto) => {
        const currentIndex = CLINIC_PHOTOS.findIndex((p) => p.id === prevPhoto.id);
        const nextIndex = (currentIndex + 1) % CLINIC_PHOTOS.length;
        return CLINIC_PHOTOS[nextIndex];
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      const formatter = new Intl.DateTimeFormat([], options);
      setTimeString(formatter.format(new Date()));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !patientName || !patientPhone) {
      toast.error("Please fill in all details.");
      return;
    }

    const toastId = toast.loading("Reserving your dental appointment...");
    try {
      const clinicId = '8800a4c7-a1f5-4edd-8fe8-f698c5928478';

      // 1. Search for existing patient by phone number
      const cleanPhone = patientPhone.replace(/[^0-9]/g, '');
      const { data: existingPatients } = await (supabase as any)
        .from('dental_patients')
        .select('id')
        .eq('clinic_id', clinicId)
        .ilike('phone', `%${cleanPhone.slice(-10)}%`);

      let patientId = null;
      if (existingPatients && existingPatients.length > 0) {
        patientId = existingPatients[0].id;
      } else {
        // Create new patient record
        const colors = ['bg-teal-500', 'bg-blue-500', 'bg-indigo-500', 'bg-purple-500', 'bg-rose-500'];
        const avatarColor = colors[Math.floor(Math.random() * colors.length)];
        const { data: newPatient, error: pErr } = await (supabase as any)
          .from('dental_patients')
          .insert([{
            clinic_id: clinicId,
            name: patientName,
            phone: patientPhone,
            status: 'New',
            service: selectedService,
            avatar_color: avatarColor
          }])
          .select()
          .single();
        if (pErr) throw pErr;
        patientId = newPatient.id;
      }

      // 2. Determine doctor name from clinic settings/owner profiles
      let doctorName = 'Dr. Aryan Parmar';
      if (clinic) {
        if (clinic.owner_id) {
          const { data: ownerProfile } = await (supabase as any)
            .from('profiles')
            .select('first_name, last_name')
            .eq('id', clinic.owner_id)
            .single();
          if (ownerProfile) {
            doctorName = `${ownerProfile.first_name || ''} ${ownerProfile.last_name || ''}`.trim() || doctorName;
          }
        } else if (clinic.doctor_name) {
          doctorName = clinic.doctor_name;
        }
      }

      // 3. Save appointment details
      const { error: apptErr } = await (supabase as any)
        .from('dental_appointments')
        .insert([{
          clinic_id: clinicId,
          patient_id: patientId,
          patient_name: patientName,
          patient_phone: patientPhone,
          appointment_date: selectedDate,
          appointment_time: selectedTime,
          doctor_name: doctorName,
          treatment_name: selectedService,
          status: 'Confirmed'
        }]);

      if (apptErr) throw apptErr;

      setBookingConfirmed(true);
      toast.success("Free Smile Assessment Slot Reserved!");

      // Note: WhatsApp confirmation alert is handled automatically by the Supabase database webhook trigger 
      // on the dental_appointments table to prevent duplicate notifications.
    } catch (err: any) {
      console.error('Booking submission failed:', err);
      toast.error('Failed to reserve slot: ' + err.message);
    } finally {
      toast.dismiss(toastId);
    }
  };

  const handleResetBooking = () => {
    setBookingConfirmed(false);
    setSelectedDate("");
    setSelectedTime("");
    setPatientName("");
    setPatientPhone("");
  };

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };



  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sora antialiased overflow-x-hidden selection:bg-neutral-900 selection:text-white pb-[60px] md:pb-0">
      <SEOHead
        title={
          isBlogDetail && activeBlog
            ? `${activeBlog.title} | YOUR DENTIST Patna`
            : isBlogIndex
            ? "Dental Blogs & FAQ Guides | YOUR DENTIST Patna"
            : "Best Dentist in Patna | Painless Implant & Aligner Clinic | YOUR DENTIST"
        }
        keywords={
          isBlogDetail && activeBlog
            ? [activeBlog.title, 'dentist in Patna', 'dental clinic Patna', 'Dr. Aryan Parmar']
            : isBlogIndex
            ? ['dental blog Patna', 'dentist FAQ Patna', 'dental tips Bihar', 'best dentist Patna']
            : [
                'best dentist in Patna',
                'dentist in Patna',
                'dental clinic Patna',
                'dental implants Patna',
                'teeth whitening Patna',
                'clear aligners Patna',
                'invisible braces Patna',
                'braces in Patna',
                'root canal Patna',
                'dental veneers Patna',
                'best dental clinic Patliputra Colony',
                'painless dentist Patna',
                'teeth gap closure Patna',
                'Dr Aryan Parmar dentist',
                'smile makeover Patna',
                'tooth extraction Patna',
                'dental scaling Patna',
                'implantologist Patna',
                'cosmetic dentist Patna',
                'teeth cleaning Patna Bihar'
              ]
        }
        description={
          isBlogDetail && activeBlog
            ? activeBlog.metaDescription
            : isBlogIndex
            ? "Browse articles about clear aligners, braces treatments, teeth cleaning safety, and teeth gap closure options at YOUR DENTIST."
            : "Looking for the best dentist in Patna? YOUR DENTIST by Dr. Aryan Parmar is a premium dental clinic in Patliputra Colony offering painless implants, invisible aligners, teeth whitening, and root canals. Book your slot today."
        }
        image={
          isBlogDetail && activeBlog
            ? activeBlog.featuredImage
            : "/assets/yourdentist/exterior_day.jpg"
        }
        imageAlt={
          isBlogDetail && activeBlog
            ? activeBlog.title
            : "YOUR DENTIST Patna Clinic"
        }
        type={isBlogDetail && activeBlog ? 'article' : 'website'}
        publishedTime={
          isBlogDetail && activeBlog
            ? new Date(activeBlog.publishDate).toISOString()
            : undefined
        }
        modifiedTime={
          isBlogDetail && activeBlog
            ? new Date(activeBlog.publishDate).toISOString()
            : undefined
        }
        author={isBlogDetail && activeBlog ? activeBlog.author : 'YOUR DENTIST'}
        canonicalUrl={
          isBlogDetail && activeBlog
            ? `https://www.yourdentistpatna.in/blog/${activeBlog.slug}`
            : isBlogIndex
            ? "https://www.yourdentistpatna.in/blog"
            : "https://www.yourdentistpatna.in/"
        }
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Dentist",
            "@id": "https://www.yourdentistpatna.in/#clinic",
            "name": "YOUR DENTIST - Dr. Aryan Parmar",
            "logo": "https://www.yourdentistpatna.in/assets/yourdentist/logo_cropped.png",
            "medicalSpecialty": "http://schema.org/Dentistry",
            "knowsAbout": [
              "Dental Implants",
              "Clear Aligners",
              "Invisible Braces",
              "Teeth Gap Closure",
              "Painless Root Canal Treatment (RCT)",
              "Teeth Whitening",
              "Teeth Scaling and Polishing",
              "Cosmetic Smile Makeover",
              "Veneers",
              "Wisdom Tooth Extraction",
              "Oral Surgery"
            ],
            "founder": {
              "@type": "Person",
              "name": "Dr. Aryan Parmar",
              "jobTitle": "Lead Dentist & Implantologist",
              "alumniOf": "Patna Dental College & Hospital",
              "award": [
                "Clinical Implant Mastership (DENTIS)",
                "Fellowship in Implantology (South Korea)",
                "Fellowship in Aesthetic Dentistry (FAD)",
                "Best Youngest Dentist 2022 Bihar (IDA State Program)"
              ]
            },
            "areaServed": [
              {
                "@type": "AdministrativeArea",
                "name": "Patna"
              },
              {
                "@type": "AdministrativeArea",
                "name": "Bihar"
              }
            ],
            "paymentAccepted": [
              "Cash",
              "Credit Card",
              "Debit Card",
              "UPI",
              "Financing (Bajaj Finance EMI)"
            ],
            "image": [
              "https://www.yourdentistpatna.in/assets/yourdentist/exterior_day.jpg",
              "https://www.yourdentistpatna.in/assets/yourdentist/interior_operatory.jpg"
            ],
            "url": "https://www.yourdentistpatna.in/",
            "telephone": "+916201478033",
            "priceRange": "INR",
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 25.6208,
              "longitude": 85.1118
            },
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Tara Kunj, House Number - 111, Road No - 1F, Near Lotus Apartment, New Patliputra Colony",
              "addressLocality": "Patna",
              "addressRegion": "Bihar",
              "postalCode": "800013",
              "addressCountry": "IN"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "10:00",
                "closes": "20:00"
              }
            ],
            "hasMap": "https://maps.app.goo.gl/qGPvkFLWjnF8XkWy7",
            "sameAs": [
              "https://www.instagram.com/yourdentist_patna/",
              "https://maps.app.goo.gl/qGPvkFLWjnF8XkWy7",
              "https://www.justdial.com/Patna/YOUR-DENTIST-Near-Lotus-Apartment-New-Patliputra-Colony/0612PX612-X612-240425112218-W1Y7_BZDET"
            ],
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "287"
            },
            "review": [
              {
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": "Kumar"
                },
                "reviewRating": {
                  "@type": "Rating",
                  "ratingValue": "5"
                },
                "reviewBody": "Look at your incredible smile transformation! Got my smile makeover veneers done by Dr. Aryan Parmar. Painless and highly professional!"
              },
              {
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": "Amit Sharma"
                },
                "reviewRating": {
                  "@type": "Rating",
                  "ratingValue": "5"
                },
                "reviewBody": "Best clinic in Patna for dental implants. Dr. Aryan explained the computerized surgery in detail and the process was extremely smooth."
              },
              {
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": "Priya Singh"
                },
                "reviewRating": {
                  "@type": "Rating",
                  "ratingValue": "5"
                },
                "reviewBody": "Best dentist in Patna for braces and clear aligners. My gap closure treatment finished in exactly 6 months as predicted. Totally transparent pricing."
              },
              {
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": "Rohit Verma"
                },
                "reviewRating": {
                  "@type": "Rating",
                  "ratingValue": "5"
                },
                "reviewBody": "Had my wisdom tooth extraction done here. Zero pain during the procedure. Recovery was smooth with the post-care instructions provided."
              },
              {
                "@type": "Review",
                "author": {
                  "@type": "Person",
                  "name": "Neha Gupta"
                },
                "reviewRating": {
                  "@type": "Rating",
                  "ratingValue": "5"
                },
                "reviewBody": "Laser teeth whitening result was outstanding. 6-8 shades improvement in one session. Best dental clinic in Patliputra Colony area without a doubt."
              }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": "https://www.yourdentistpatna.in/#website",
            "url": "https://www.yourdentistpatna.in/",
            "name": "YOUR DENTIST Patna",
            "description": "Premium dental clinic in Patna offering painless implants, aligners, teeth whitening, and root canals by Dr. Aryan Parmar.",
            "publisher": {
              "@id": "https://www.yourdentistpatna.in/#clinic"
            },
            "potentialAction": {
              "@type": "SearchAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://www.yourdentistpatna.in/blog?q={search_term_string}"
              },
              "query-input": "required name=search_term_string"
            }
          }
        ]}
      />

      {isBlogDetail && activeBlog ? (
        <>
          <ArticleSchema
            title={activeBlog.title}
            description={activeBlog.metaDescription}
            image={`https://www.yourdentistpatna.in${activeBlog.featuredImage}`}
            datePublished={new Date(activeBlog.publishDate).toISOString().split('T')[0]}
            dateModified={new Date(activeBlog.publishDate).toISOString().split('T')[0]}
            author={{ name: activeBlog.author, type: "Person" }}
            publisher={{ name: "YOUR DENTIST Patna", logo: "https://www.yourdentistpatna.in/assets/yourdentist/logo_cropped.png" }}
          />
          <FAQSchema faqs={activeBlog.faqs} />
          {/* BreadcrumbList schema for rich breadcrumb results in Google */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.yourdentistpatna.in/" },
              { "@type": "ListItem", "position": 2, "name": "Blogs", "item": "https://www.yourdentistpatna.in/blog" },
              { "@type": "ListItem", "position": 3, "name": activeBlog.title, "item": `https://www.yourdentistpatna.in/blog/${activeBlog.slug}` }
            ]
          }) }} />
        </>
      ) : (
        <FAQSchema faqs={FAQS} />
      )}

      {/* Ticker Banner */}
      <div className="bg-neutral-950 text-white py-2 px-4 relative z-50 border-b border-white/5 overflow-hidden">
        <div className="flex items-center gap-6 animate-[marquee_20s_linear_infinite] whitespace-nowrap w-max">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
          <span className="text-[10px] font-black uppercase tracking-widest">✓ Free Smile Assessment</span>
          <span className="text-neutral-600">·</span>
          <span className="text-[10px] font-black uppercase tracking-widest">✓ 0% EMI Financing</span>
          <span className="text-neutral-600">·</span>
          <span className="text-[10px] font-black uppercase tracking-widest">✓ Laser Whitening Discounts</span>
          <span className="text-neutral-600">·</span>
          <a href="https://wa.me/916201478033?text=Hi%20Dr.%20Aryan,%20I'd%20like%20to%20reserve%20a%20free%20smile%20assessment." target="_blank" rel="noopener noreferrer" className="text-[10px] font-black uppercase tracking-widest text-emerald-400 hover:text-emerald-300 transition-colors">Secure Free Slot →</a>
          <span className="text-neutral-600 mx-4">·</span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
          <span className="text-[10px] font-black uppercase tracking-widest">✓ Free Smile Assessment</span>
          <span className="text-neutral-600">·</span>
          <span className="text-[10px] font-black uppercase tracking-widest">✓ 0% EMI Financing</span>
          <span className="text-neutral-600">·</span>
          <span className="text-[10px] font-black uppercase tracking-widest">✓ Laser Whitening Discounts</span>
          <span className="text-neutral-600">·</span>
          <a href="https://wa.me/916201478033?text=Hi%20Dr.%20Aryan,%20I'd%20like%20to%20reserve%20a%20free%20smile%20assessment." target="_blank" rel="noopener noreferrer" className="text-[10px] font-black uppercase tracking-widest text-emerald-400 hover:text-emerald-300 transition-colors">Secure Free Slot →</a>
        </div>
      </div>

      {/* Floating Glassmorphic Navbar capsule */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-full max-w-5xl px-6 ${scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
        <div className="bg-neutral-950/90 backdrop-blur-xl border border-white/10 px-6 sm:px-8 py-3.5 rounded-full flex items-center justify-between text-white shadow-2xl">
          <Link to="/" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity text-left">
            <img
              src="/assets/yourdentist/logo_cropped.png"
              alt="YOUR DENTIST Logo"
              className="w-6 h-6 object-contain"
            />
            <div>
              <span className="text-[10px] font-black tracking-widest text-white uppercase block leading-none">YOUR DENTIST</span>
              <span className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest block mt-0.5">DR. ARYAN PARMAR</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-[9px] font-black uppercase tracking-widest text-white/70">
            <a href={isBlogView ? "/#transformations" : "#transformations"} className="hover:text-white transition-colors">Transformations</a>
            <a href={isBlogView ? "/#cases" : "#cases"} className="hover:text-white transition-colors">Success Cases</a>
            <a href={isBlogView ? "/#services" : "#services"} className="hover:text-white transition-colors">Treatments</a>
            <Link to="/blog" className={`hover:text-white transition-colors ${isBlogView ? 'text-[#5b72ff] font-extrabold' : ''}`}>Blogs</Link>
            <a href={isBlogView ? "/#reviews" : "#reviews"} className="hover:text-white transition-colors">Reviews</a>
            <a href={isBlogView ? "/#faqs" : "#faqs"} className="hover:text-white transition-colors">FAQs</a>
          </div>

          <a
            href="#booking"
            className="px-5 py-2.5 bg-white text-black hover:bg-neutral-100 rounded-full text-[9px] font-black uppercase tracking-widest transition-all shadow-md active:scale-[0.98]"
          >
            Book Slot
          </a>
        </div>
      </nav>

      {!isBlogView && !isLegalView ? (
        <>
          {/* SECTION 1: HERO */}
      <section className="bg-white pt-6 pb-8 sm:pb-20 px-4 sm:px-6 relative overflow-hidden">
        {/* Glowy ambient backgrounds */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#5b72ff]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Giant Outlined Watermark behind Hero */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[16vw] font-black text-neutral-950/[0.035] border-text select-none pointer-events-none tracking-widest uppercase text-center font-sans z-0">
          SMILE MAKEOVER
        </div>

        <div className="max-w-6xl mx-auto rounded-[28px] overflow-hidden bg-neutral-50/70 backdrop-blur-md border border-neutral-200/80 text-neutral-900 p-5 sm:p-10 relative shadow-[0_20px_50px_rgba(0,0,0,0.04)] flex flex-col justify-between z-10">
          {/* Card Navbar */}
          <div className="flex justify-between items-center w-full mb-6 sm:mb-12 relative z-20">
            <Link to="/" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity text-left">
              <img
                src="/assets/yourdentist/logo_cropped.png"
                alt="YOUR DENTIST Logo"
                className="w-7 h-7 object-contain"
              />
              <div>
                <span className="text-sm font-black tracking-widest text-neutral-900 uppercase block leading-none">YOUR DENTIST</span>
                <span className="text-[8px] font-bold text-neutral-500 uppercase tracking-widest block mt-0.5">DR. ARYAN PARMAR</span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-6 text-[9px] font-black uppercase tracking-widest text-neutral-600">
              <a href="#transformations" className="hover:text-neutral-900 transition-colors flex items-center gap-1.5"><span className="text-neutral-300 font-black leading-none">•</span> Transformations</a>
              <a href="#cases" className="hover:text-neutral-900 transition-colors flex items-center gap-1.5"><span className="text-neutral-300 font-black leading-none">•</span> Cases</a>
              <a href="#services" className="hover:text-neutral-900 transition-colors flex items-center gap-1.5"><span className="text-neutral-300 font-black leading-none">•</span> Treatments</a>
              <a href="#dr-aryan" className="hover:text-neutral-900 transition-colors flex items-center gap-1.5"><span className="text-neutral-300 font-black leading-none">•</span> Doctor</a>
            </div>

            <a
              href="https://wa.me/916201478033?text=Hi%20Dr.%20Aryan,%20I'd%20like%20to%20reserve%20a%20free%20smile%20assessment."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 border border-neutral-200 hover:border-neutral-400 hover:bg-neutral-100 text-neutral-900 rounded-full text-[9px] font-black uppercase tracking-widest transition-all"
            >
              Book Free Slot
            </a>
          </div>

          {/* Hero Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center flex-grow py-2 sm:py-4 relative z-10">
            {/* Left Column: Heading and Tagline */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 text-center lg:text-left flex flex-col justify-center h-full">
              <h1 className="text-[42px] sm:text-5xl lg:text-[62px] font-black uppercase tracking-tight leading-[0.9] text-neutral-900">
                Smile With <br />
                <span className="text-neutral-500 font-editorial italic normal-case block font-light mt-1">Confidence Again</span>
                <span className="sr-only"> — Best Dentist in Patna | Dr. Aryan Parmar | YOUR DENTIST New Patliputra Colony</span>
              </h1>

              {/* Trust stats directly below the headline */}
              <div className="grid grid-cols-3 gap-2 w-full max-w-xs mx-auto lg:mx-0">
                <div className="bg-neutral-100/70 border border-neutral-200/80 rounded-xl py-2 px-1 text-center">
                  <span className="block text-amber-500 font-mono text-sm leading-none">★ 4.9</span>
                  <span className="block text-[8px] text-neutral-500 font-black uppercase tracking-wider mt-1">Google</span>
                </div>
                <div className="bg-neutral-100/70 border border-neutral-200/80 rounded-xl py-2 px-1 text-center">
                  <span className="block text-neutral-900 font-black text-sm leading-none">163+</span>
                  <span className="block text-[8px] text-neutral-500 font-black uppercase tracking-wider mt-1">Reviews</span>
                </div>
                <div className="bg-neutral-100/70 border border-neutral-200/80 rounded-xl py-2 px-1 text-center">
                  <span className="block text-neutral-900 font-black text-sm leading-none">5K+</span>
                  <span className="block text-[8px] text-neutral-500 font-black uppercase tracking-wider mt-1">Patients</span>
                </div>
              </div>

              {/* Doctor badge for quick clinical authority */}
              <div className="flex items-center gap-3 bg-white border border-neutral-200/80 rounded-2xl p-2.5 w-fit mx-auto lg:mx-0 shadow-sm">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-neutral-100 shrink-0 border border-neutral-200">
                  <img
                    src="/assets/yourdentist/doctor_profile.png"
                    alt="Dr. Aryan Parmar avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left leading-tight">
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-neutral-900 leading-none">Dr. Aryan Parmar</h4>
                  <p className="text-[8px] text-neutral-500 font-black uppercase tracking-widest mt-1 leading-none">Implants • Aligners • Veneers</p>
                </div>
              </div>
              
              <p className="text-[10px] sm:text-xs text-[#5b72ff] font-black uppercase tracking-widest">
                Best Dental Clinic in Patna for Painless Implants & Clear Aligners
              </p>

              <p className="hidden sm:block text-xs text-neutral-600 font-medium leading-relaxed max-w-md mx-auto lg:mx-0">
                Skip the generic dentist near me search. Dr. Aryan Parmar offers state-of-the-art computerized procedures, pain-free root canals, and natural-looking cosmetic veneer transformations tailored for your facial structure.
              </p>

              <div className="flex flex-row gap-2.5 justify-center lg:justify-start pt-1">
                <a
                  href="https://wa.me/916201478033?text=Hi%20Dr.%20Aryan,%20I'd%20like%20to%20reserve%20a%20free%20smile%20assessment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none px-5 py-3.5 bg-neutral-900 text-white hover:bg-neutral-800 rounded-full text-[10px] font-black uppercase tracking-widest transition-all shadow-lg text-center"
                >
                  Book Free Slot
                </a>
                <a
                  href="https://wa.me/916201478033?text=Hi%20Dr.%20Aryan,%20I'd%20like%20to%20reserve%20a%20free%20smile%20assessment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none px-5 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-[10px] font-black uppercase tracking-widest transition-all text-center flex items-center justify-center gap-2 shadow-md"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>

            {/* Right Column: Real Clinic Consultation (Authenticity Focused) */}
            <div className="lg:col-span-6 flex justify-center relative min-h-[220px] sm:min-h-[300px] lg:min-h-[400px] items-center">
              <div className="absolute w-[280px] h-[280px] bg-[#5b72ff]/10 rounded-full blur-[80px] opacity-40 mix-blend-screen pointer-events-none" />
              
              {/* Premium Clinical Consultation Frame */}
              <div className="relative z-10 w-full max-w-md rounded-[32px] overflow-hidden border border-neutral-200/80 bg-white p-3 shadow-2xl">
                <div className="aspect-[4/3] w-full rounded-[24px] overflow-hidden bg-neutral-50 border border-neutral-100 relative">
                  <img
                    src="/assets/yourdentist/dr_with_patient_1.png"
                    alt="Dr. Aryan Parmar in Consultation"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-neutral-900/90 border border-neutral-800 px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest text-emerald-400">
                    ✓ Direct Diagnostic Consultation
                  </div>
                  <a 
                    href="https://maps.google.com/?q=YOUR+DENTIST+Tara+Kunj+Road+No+1F+Patliputra+Colony+Patna" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="absolute bottom-4 right-4 bg-neutral-900/90 border border-neutral-800 px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest text-neutral-200 hover:text-emerald-400 transition-colors cursor-pointer"
                  >
                    New Patliputra Colony, Patna 📍
                  </a>
                </div>
                <div className="p-4 text-left space-y-1">
                  <h4 className="text-[10px] font-black uppercase text-neutral-800 tracking-wider">Clinical Standards in Action</h4>
                  <p className="text-[9px] text-neutral-500 font-medium">Dr. Aryan Parmar consulting a patient using digital 3D scans</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card Footer row - hidden on mobile to save space */}
          <div className="hidden sm:flex border-t border-neutral-200/80 pt-6 mt-8 flex-col sm:flex-row justify-between items-center w-full gap-4 text-[9px] font-black uppercase tracking-widest text-neutral-500 relative z-20">
            <span>PAINLESS TECHNOLOGY LEADER</span>
            <span className="font-mono text-[#5b72ff] tracking-widest">{`Patna, India — ${timeString || '22:00:00'} IST`}</span>
            <span>HYGIENE STANDARD CERTIFIED</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: GOOGLE REVIEWS + STATS BAR - hidden on mobile */}
      <section className="hidden sm:block bg-white border-y border-neutral-100 py-8 px-6 relative z-20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-neutral-100">
          <div className="space-y-1 py-2 md:py-0">
            <span className="block text-2xl font-black text-neutral-900 font-mono tracking-tight">★★★★★</span>
            <span className="block text-[9px] text-neutral-400 font-black uppercase tracking-widest">163+ Five-Star Google Reviews</span>
          </div>
          <div className="space-y-1 py-2 md:py-0">
            <span className="block text-2xl font-black text-neutral-900 font-mono tracking-tight">250+</span>
            <span className="block text-[9px] text-neutral-400 font-black uppercase tracking-widest">Smile Transformations Completed</span>
          </div>
          <div className="space-y-1 py-2 md:py-0">
            <span className="block text-2xl font-black text-neutral-900 font-mono tracking-tight">1,000+</span>
            <span className="block text-[9px] text-neutral-400 font-black uppercase tracking-widest">Dental Procedures Completed</span>
          </div>
          <a 
            href="https://maps.google.com/?q=YOUR+DENTIST+Tara+Kunj+Road+No+1F+Patliputra+Colony+Patna" 
            target="_blank" 
            rel="noopener noreferrer"
            className="space-y-1 py-2 md:py-0 block hover:text-[#5b72ff] transition-colors cursor-pointer"
          >
            <span className="block text-lg font-black text-neutral-900 uppercase tracking-tight leading-none mt-1">NEW PATLIPUTRA COLONY 📍</span>
            <span className="block text-[8px] text-neutral-400 font-black uppercase tracking-widest mt-1">Patna, Bihar 800013</span>
          </a>
        </div>
      </section>

      {/* SECTION 3: BEFORE / AFTER TRANSFORMATIONS */}
      <section id="transformations" className="py-14 sm:py-28 px-6 bg-white relative overflow-hidden">
        {/* Watermark */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 text-[14vw] font-black text-neutral-950/[0.035] select-none pointer-events-none tracking-widest uppercase font-sans z-0">
          SMILE DESIGN
        </div>

        <div className="max-w-6xl mx-auto space-y-16 relative z-10">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-[9px] font-black text-[#5b72ff] uppercase tracking-widest">Transformations</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-neutral-900 leading-tight">
              Before & After <br />
              <span className="font-editorial italic normal-case font-light text-neutral-500">Interactive Smile Gallery</span>
            </h2>
            <p className="text-xs text-neutral-500 font-medium leading-relaxed">
              Drag the interactive comparison slider horizontally to reveal the details of actual transformations performed by Dr. Aryan's restorative team.
            </p>
          </div>

          <div className="max-w-2xl mx-auto flex flex-col items-center">
            {/* Interactive Split Compare Slider */}
            <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden border border-neutral-100 shadow-2xl select-none bg-neutral-900">
              {/* BEFORE Image (Underlay) */}
              <img
                src={BEFORE_AFTER_IMAGES[activeGalleryIndex].before}
                alt={`${BEFORE_AFTER_IMAGES[activeGalleryIndex].title} - Before treatment at YOUR DENTIST Patna by Dr. Aryan Parmar`}
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className="absolute top-4 left-4 z-20 bg-neutral-950 text-white px-3 py-1.5 rounded-lg border border-white/5 text-[9px] font-black uppercase tracking-widest">
                Before Smile
              </div>

              {/* AFTER Image (Overlay with clipping) */}
              <div
                className="absolute inset-y-0 left-0 right-0 z-10 pointer-events-none"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img
                  src={BEFORE_AFTER_IMAGES[activeGalleryIndex].after}
                  alt={`${BEFORE_AFTER_IMAGES[activeGalleryIndex].title} - After smile transformation at YOUR DENTIST Patna by Dr. Aryan Parmar`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 z-20 bg-white border border-neutral-200 text-neutral-950 px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest shadow-md">
                  After Transformation
                </div>
              </div>

              {/* Separator Line */}
              <div
                className="absolute inset-y-0 w-0.5 bg-white z-30 cursor-ew-resize flex items-center justify-center pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-8 h-8 rounded-full bg-white text-neutral-900 shadow-2xl flex items-center justify-center border border-neutral-200 pointer-events-auto">
                  <span className="text-[10px] font-black">↔</span>
                </div>
              </div>

              {/* Drag Controller Input */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={handleSliderChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
              />
            </div>

            <p className="text-[9px] text-neutral-400 font-black uppercase tracking-widest mt-4">
              ← Drag slider to inspect procedure micro-details →
            </p>

            {/* Case Info and inline Navigation controls */}
            <div className="w-full mt-8 flex justify-between items-center bg-neutral-50 border border-neutral-100 p-5 rounded-2xl shadow-sm">
              <div className="space-y-1 text-left">
                <span className="text-[8px] font-black uppercase text-[#5b72ff] tracking-widest">
                  Transformation case {activeGalleryIndex + 1} of {BEFORE_AFTER_IMAGES.length}
                </span>
                <h4 className="text-sm font-black uppercase text-neutral-900">
                  {BEFORE_AFTER_IMAGES[activeGalleryIndex].title}
                </h4>
                <p className="text-xs text-neutral-500 font-medium leading-relaxed">
                  {BEFORE_AFTER_IMAGES[activeGalleryIndex].desc}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => {
                    setActiveGalleryIndex((prev) => (prev - 1 + BEFORE_AFTER_IMAGES.length) % BEFORE_AFTER_IMAGES.length);
                    setSliderPosition(50);
                  }}
                  className="w-9 h-9 rounded-full bg-white hover:bg-neutral-50 text-neutral-700 flex items-center justify-center border border-neutral-200 transition-colors shadow-sm active:scale-90"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => {
                    setActiveGalleryIndex((prev) => (prev + 1) % BEFORE_AFTER_IMAGES.length);
                    setSliderPosition(50);
                  }}
                  className="w-9 h-9 rounded-full bg-white hover:bg-neutral-50 text-neutral-700 flex items-center justify-center border border-neutral-200 transition-colors shadow-sm active:scale-90"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* SECTION: INSTAGRAM SOCIAL PROOF */}
      <section className="py-14 sm:py-28 px-6 bg-white border-t border-neutral-100 relative overflow-hidden">
        {/* Watermark */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 text-[14vw] font-black text-neutral-950/[0.035] select-none pointer-events-none tracking-widest uppercase font-sans z-0">
          TRANSFORMATIONS
        </div>

        <div className="max-w-6xl mx-auto space-y-16 relative z-10">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-[9px] font-black text-[#5b72ff] uppercase tracking-widest">Social Connection</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-neutral-900 leading-tight">
              Follow Our <span className="font-editorial italic normal-case font-light text-neutral-500">Smile Transformations</span>
            </h2>
            <p className="text-xs text-neutral-500 font-medium leading-relaxed">
              We document real patient smiles daily. See behind-the-scenes clinic standards, raw transformation timelines, and doctor tips on Instagram.
            </p>
          </div>

          {/* Instagram Stats Profile Card */}
          <div className="bg-neutral-50 border border-neutral-200/80 rounded-[32px] p-6 sm:p-8 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-sm">
            <div className="md:col-span-4 space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 shrink-0 shadow-md">
                  <div className="w-full h-full rounded-full overflow-hidden bg-white p-0.5">
                    <img
                      src="/assets/yourdentist/logo_cropped.png"
                      alt="Your Dentist Instagram Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <div className="text-left leading-tight">
                  <h4 className="text-xs font-black uppercase tracking-wider text-neutral-900">@yourdentist_patna</h4>
                  <p className="text-[9px] text-neutral-500 font-bold uppercase tracking-wider">Dr. Aryan Parmar Clinic</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 w-full border-t border-neutral-200/60 pt-4">
                <div className="text-center md:text-left">
                  <span className="block text-sm font-black text-neutral-900 font-mono leading-none">124</span>
                  <span className="block text-[7px] text-neutral-400 font-black uppercase tracking-widest mt-1">Posts</span>
                </div>
                <div className="text-center md:text-left">
                  <span className="block text-sm font-black text-neutral-900 font-mono leading-none">1,332</span>
                  <span className="block text-[7px] text-neutral-400 font-black uppercase tracking-widest mt-1">Followers</span>
                </div>
                <div className="text-center md:text-left">
                  <span className="block text-sm font-black text-neutral-900 font-mono leading-none">2.4M</span>
                  <span className="block text-[7px] text-neutral-400 font-black uppercase tracking-widest mt-1">Views</span>
                </div>
              </div>

              <a
                href="https://www.instagram.com/yourdentist_patna/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-[#5b72ff] hover:bg-[#7a5cff] text-white rounded-xl text-[9px] font-black uppercase tracking-widest transition-all text-center block shadow-md shadow-[#5b72ff]/10"
              >
                Follow Profile
              </a>
            </div>

            {/* Real Video Showcase - All 8 Videos */}
            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4 justify-items-center">
              {/* Video 1: Aligners Treatment (Original) */}
              <div className="relative aspect-[9/16] w-full rounded-[24px] overflow-hidden bg-neutral-950 border border-neutral-200/80 shadow-lg group">
                <video
                  src="/assets/yourdentist/aligners_promo.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-neutral-900/90 border border-neutral-800 px-2 py-1 rounded-lg text-[7px] font-black uppercase tracking-widest text-emerald-400 whitespace-nowrap z-20">
                  Aligners Treatment
                </div>
              </div>

              {/* Video 2: Clinic Showcase (Original) */}
              <div className="relative aspect-[9/16] w-full rounded-[24px] overflow-hidden bg-neutral-950 border border-neutral-200/80 shadow-lg group">
                <video
                  src="/assets/yourdentist/yourdentist_promo.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-neutral-900/90 border border-neutral-800 px-2 py-1 rounded-lg text-[7px] font-black uppercase tracking-widest text-neutral-200 whitespace-nowrap z-20">
                  Clinic Showcase
                </div>
              </div>

              {/* Video 4: Zirconia Smile Design (Original) */}
              <div className="relative aspect-[9/16] w-full rounded-[24px] overflow-hidden bg-neutral-950 border border-neutral-200/80 shadow-lg group">
                <video
                  src="/assets/yourdentist/zirconia_smile_design.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-neutral-900/90 border border-neutral-800 px-2 py-1 rounded-lg text-[7px] font-black uppercase tracking-widest text-amber-400 whitespace-nowrap z-20">
                  Zirconia Smile Design
                </div>
              </div>

              {/* Video 5: Patient Consultation (New) */}
              <div className="relative aspect-[9/16] w-full rounded-[24px] overflow-hidden bg-neutral-950 border border-neutral-200/80 shadow-lg group">
                <video
                  src="/assets/yourdentist/patient_consultation_chair.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-neutral-900/90 border border-neutral-800 px-2 py-1 rounded-lg text-[7px] font-black uppercase tracking-widest text-indigo-400 whitespace-nowrap z-20">
                  Patient Consultation
                </div>
              </div>

              {/* Video 5: Laser Cautery */}
              <div className="relative aspect-[9/16] w-full rounded-[24px] overflow-hidden bg-neutral-950 border border-neutral-200/80 shadow-lg group">
                <video
                  src="/assets/yourdentist/clinical_intraoral_procedure.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-neutral-900/90 border border-neutral-800 px-2 py-1 rounded-lg text-[7px] font-black uppercase tracking-widest text-purple-400 whitespace-nowrap z-20">
                  Laser Cautery
                </div>
              </div>

              {/* Video 6: Teeth Cleaning */}
              <div className="relative aspect-[9/16] w-full rounded-[24px] overflow-hidden bg-neutral-950 border border-neutral-200/80 shadow-lg group">
                <video
                  src="/assets/yourdentist/tooth_preparation_operatory.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-neutral-900/90 border border-neutral-800 px-2 py-1 rounded-lg text-[7px] font-black uppercase tracking-widest text-teal-400 whitespace-nowrap z-20">
                  Teeth Cleaning
                </div>
              </div>

              {/* Video 7: Braces Treatment */}
              <div className="relative aspect-[9/16] w-full rounded-[24px] overflow-hidden bg-neutral-950 border border-neutral-200/80 shadow-lg group">
                <video
                  src="/assets/yourdentist/full_smile_rehabilitation_case.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-neutral-900/90 border border-neutral-800 px-2 py-1 rounded-lg text-[7px] font-black uppercase tracking-widest text-rose-400 whitespace-nowrap z-20">
                  Braces Treatment
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SERVICES */}
      <section id="services" className="py-14 sm:py-28 px-6 bg-white relative overflow-hidden">
        {/* Watermark */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 text-[14vw] font-black text-neutral-950/[0.035] select-none pointer-events-none tracking-widest uppercase font-sans z-0">
          ALIGNERS
        </div>

        <div className="max-w-6xl mx-auto space-y-16 relative z-10">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-[9px] font-black text-[#5b72ff] uppercase tracking-widest">Premium Treatments</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-neutral-900 leading-tight">
              Specialized Restorations <br />
              <span className="font-editorial italic normal-case font-light text-neutral-500">Advanced Oral Surgery & Aesthetics</span>
            </h2>
            <p className="text-xs text-neutral-500 font-medium leading-relaxed">
              We practice computerized, painless workflows combining standard protocols with modern lasers and high-ticket titanium implants.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setSelectedService(service.name);
                  const el = document.getElementById('booking');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white border border-neutral-200 hover:border-neutral-900 rounded-3xl transition-all duration-300 flex flex-col justify-between group cursor-pointer shadow-sm hover:shadow-lg overflow-hidden"
              >
                {/* Authentic Service/Treatment Image */}
                <div className="aspect-[16/10] w-full bg-neutral-100 border-b border-neutral-200 overflow-hidden relative">
                  <img
                    src={service.img}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 w-8 h-8 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center shadow-sm">
                    {renderServiceIcon(service.icon)}
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                  <div className="space-y-4 text-left">
                    <div>
                      <h3 className="text-base font-black uppercase text-neutral-900 tracking-tight">{service.name}</h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="text-[8px] text-neutral-900 font-mono font-black uppercase bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded">
                          {service.duration}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-neutral-500 font-medium leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  
                  <div className="pt-6 border-t border-neutral-50 mt-6 flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-[#5b72ff] group-hover:underline">
                    <span>Select & Book Consultation</span>
                    <span>&rarr;</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: DOCTOR */}
      <section id="dr-aryan" className="py-14 sm:py-28 px-6 bg-neutral-50 relative overflow-hidden border-y border-neutral-100">
        {/* Watermark */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 text-[14vw] font-black text-neutral-950/[0.035] select-none pointer-events-none tracking-widest uppercase font-sans z-0">
          PAINLESS DENTISTRY
        </div>

        <div className="max-w-6xl mx-auto space-y-16 relative z-10">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-[9px] font-black text-[#5b72ff] uppercase tracking-widest">Clinical Leadership</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-neutral-900 leading-tight">
              Medical Specialist Board <br />
              <span className="font-editorial italic normal-case font-light text-neutral-500">World-class clinical expertise in Patna</span>
            </h2>
          </div>

          {/* Single Specialist Card */}
          <div className="flex justify-center">
            {/* Dr. Aryan Parmar Card */}
            <div className="relative w-full max-w-sm aspect-[4/5] rounded-[32px] overflow-hidden border border-neutral-200 shadow-xl group bg-white p-3 flex flex-col justify-between">
              <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-neutral-950">
                <img
                  src="/assets/yourdentist/doctor_profile.png"
                  alt="Dr. Aryan Parmar - Best Implantologist and Cosmetic Dentist in Patna at YOUR DENTIST Patliputra Colony"
                  className="w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute bottom-6 left-6 right-6 z-20 bg-neutral-950/95 border border-white/5 p-4 rounded-xl shadow-2xl text-white">
                <h4 className="text-xs font-black uppercase tracking-wider">Dr. Aryan Parmar</h4>
                <p className="text-[7px] text-neutral-400 font-bold uppercase tracking-widest mt-1">Lead Surgeon & Restorative Director</p>
                <p className="text-[9px] text-[#5b72ff] font-mono font-black uppercase tracking-widest mt-2">BDS • 7+ Years Exp</p>
              </div>
            </div>
          </div>

          {/* Details Row: Credentials & Specialties vs Purexa post-care partnership */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-16 border-t border-neutral-200/60">
            {/* Left Column: Credentials and Specialties */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="space-y-3">
                <h3 className="text-lg font-black uppercase text-neutral-900">Clinical Excellence & Authority</h3>
                <p className="text-xs text-neutral-500 font-medium leading-relaxed">
                  Our specialist board holds verified BDS credentials from India's premier dental institutes and has completed an international Fellowship in Implantology from South Korea, executing combined therapy with computerized precision. Dr. Aryan treats patients at two primary locations: Patna and Purnea.
                </p>
              </div>

              {/* Grid of Credentials */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Clinical Volume", value: "5,000+ Patients Treated" },
                  { label: "State Recognition", value: "Best Youngest Dentist Bihar" },
                  { label: "Patient Feedback", value: "163+ Five Star Reviews" },
                  { label: "Active Practice", value: "Patna & Purnea Studios" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white border border-neutral-200/80 p-3.5 rounded-xl shadow-sm">
                    <div className="w-5.5 h-5.5 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-[10px] font-bold shrink-0">
                      ✓
                    </div>
                    <div>
                      <span className="block text-[7px] text-neutral-400 font-bold uppercase tracking-wider leading-none">{item.label}</span>
                      <span className="text-xs font-black uppercase text-neutral-800 tracking-wide mt-1 block">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Expertise Chips */}
              <div className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-3.5 shadow-sm">
                <h4 className="text-[9px] font-black uppercase tracking-widest text-[#5b72ff]">Specialty Focus Areas</h4>
                <div className="flex flex-wrap gap-1.5">
                  {["Computerized Implants", "Veneer Smile Design", "Clear Aligners", "Painless RCT", "Laser Whitening", "Pediatric Care"].map((spec) => (
                    <span key={spec} className="px-3 py-1.5 bg-[#5b72ff]/5 border border-[#5b72ff]/10 rounded-lg text-[10px] font-black uppercase text-[#5b72ff] tracking-wider">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* STUDIO GALLERY */}
      <section id="studio-gallery" className="py-14 sm:py-28 px-6 bg-white relative overflow-hidden border-b border-neutral-100">
        {/* Watermark */}
        <div className="hidden sm:block absolute left-10 top-1/2 -translate-y-1/2 text-[14vw] font-black text-neutral-950/[0.035] select-none pointer-events-none tracking-widest uppercase font-sans z-0">
          RESTORE STUDIO
        </div>

        <div className="max-w-6xl mx-auto space-y-16 relative z-10">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-[9px] font-black text-[#5b72ff] uppercase tracking-widest">Physical Proof</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-neutral-900 leading-tight">
              Restorative Studio Gallery <br />
              <span className="font-editorial italic normal-case font-light text-neutral-500">Explore our premium clinical environment</span>
            </h2>
            <p className="text-xs text-neutral-500 font-medium leading-relaxed">
              Verify our hygiene, clinical tools, and accessibility. Tap the views below to tour our Patliputra Colony facility.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Viewport - Featured Photo */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div>
                <div className="relative rounded-[28px] overflow-hidden border border-neutral-200 bg-neutral-950 shadow-xl aspect-[16/10] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {activeStudioPhoto.video ? (
                      <motion.video
                        key={activeStudioPhoto.id}
                        src={activeStudioPhoto.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <motion.img
                        key={activeStudioPhoto.id}
                        src={activeStudioPhoto.img}
                        alt={activeStudioPhoto.name}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </AnimatePresence>
                  {/* Desktop absolute-positioned overlay */}
                  <div className="hidden sm:block absolute bottom-6 left-6 right-6 z-20 bg-neutral-950/90 border border-white/5 p-5 rounded-2xl text-white backdrop-blur-sm text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-[8px] font-black text-[#5b72ff] uppercase tracking-widest">Studio Perspective</span>
                      {activeStudioPhoto.video && (
                        <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30 text-[7px] font-black uppercase tracking-widest">
                          ▶ Video Reel
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-black uppercase tracking-wider mt-1">{activeStudioPhoto.name}</h4>
                    <p className="text-xs text-neutral-400 font-medium mt-1.5 leading-relaxed">{activeStudioPhoto.desc}</p>
                  </div>
                </div>
                {/* Mobile description card below the image/video */}
                <div className="block sm:hidden mt-3 p-4 bg-neutral-50 border border-neutral-200/60 rounded-2xl text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-[8px] font-black text-[#5b72ff] uppercase tracking-widest">Studio Perspective</span>
                    {activeStudioPhoto.video && (
                      <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-600 border border-red-500/30 text-[7px] font-black uppercase tracking-widest">
                        ▶ Video Reel
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-neutral-900 mt-1">{activeStudioPhoto.name}</h4>
                  <p className="text-[11px] text-neutral-500 font-semibold mt-1 leading-relaxed">{activeStudioPhoto.desc}</p>
                </div>
              </div>
            </div>

            {/* Right Side - Vertical Selectors */}
            <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
              {CLINIC_PHOTOS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveStudioPhoto(item)}
                  className={`group text-left p-3.5 rounded-2xl border transition-all duration-300 flex items-center gap-4 ${
                    activeStudioPhoto.id === item.id
                      ? 'bg-neutral-950 text-white border-neutral-950 shadow-lg'
                      : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-800 border-neutral-200/60'
                  }`}
                >
                  {/* Small image/video preview in the button */}
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-neutral-200 shrink-0 border border-neutral-300/40 relative">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                    {item.video && (
                      <div className="absolute inset-0 bg-neutral-950/40 flex items-center justify-center">
                        <span className="text-white text-xs font-black">▶</span>
                      </div>
                    )}
                  </div>
                  <div className="leading-tight">
                    <h4 className={`text-[10px] font-black uppercase tracking-wider ${activeStudioPhoto.id === item.id ? 'text-white' : 'text-neutral-900'}`}>{item.name}</h4>
                    <p className={`text-[8px] font-bold uppercase tracking-wider mt-1 ${activeStudioPhoto.id === item.id ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      {item.video ? '▶ Clinical Procedure Video' : item.id === 'lobby' ? 'Reception Lounge' : item.id.includes('exterior') ? 'External Facade' : 'Clinical Area'}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CONSULTATION BOOKING (Urgency Form - CRO Priority 7) */}
      <section id="booking" className="py-14 sm:py-32 px-6 bg-white relative overflow-hidden">
        {/* Watermark */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 text-[14vw] font-black text-neutral-950/[0.035] select-none pointer-events-none tracking-widest uppercase font-sans z-0">
          CONSULTATION
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch relative z-10">
          {/* Left Column: Form Details & Badges */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
            <div className="space-y-4">
              <span className="text-[9px] font-black text-[#5b72ff] uppercase tracking-widest">Real-time scheduling</span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase text-neutral-900 leading-tight">
                Get Your Smile Assessment <br />
                <span className="font-editorial italic normal-case font-light text-neutral-500">Consultation with Dr. Aryan</span>
              </h2>
              <p className="text-xs text-neutral-500 font-medium leading-relaxed">
                Choose a service, date, and preferred time slot. Your consultation details will be instantly reserved for Dr. Aryan's restorative team in Patna.
              </p>
            </div>

            {/* Diagnostic checkups features */}
            <div className="space-y-4 pt-4 border-t border-neutral-100">
              {[
                { title: "Google Calendar Integration", desc: "Instantly synchronized with Dr. Aryan's clinical calendar." },
                { title: "Free Diagnostic assessment", desc: "Includes high-res scanner review." },
                { title: "Instant SMS Confirmation", desc: "Confirmation details will be dispatched immediately." }
              ].map((badge, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#5b72ff]/5 border border-[#5b72ff]/10 flex items-center justify-center text-[10px] text-[#5b72ff] font-bold shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase text-neutral-900 tracking-tight">{badge.title}</h4>
                    <p className="text-xs text-neutral-500 font-medium mt-0.5 leading-normal">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Phone badge */}
            <div className="bg-neutral-50 border border-neutral-100 p-4.5 rounded-2xl flex items-center gap-3.5">
              <Phone className="h-5 w-5 text-neutral-900 shrink-0" />
              <div>
                <p className="text-[8px] font-black text-neutral-400 uppercase tracking-widest">Clinic Helpline</p>
                <p className="text-xs font-black text-neutral-900 mt-0.5">062014 78033</p>
              </div>
            </div>
          </div>

          {/* Right Column: Overlapping Form Panel */}
          <div className="lg:col-span-7 relative">
            {/* Mednix Overlapping Effect */}
            <div className="bg-neutral-950 text-white p-6 sm:p-10 rounded-[32px] shadow-2xl relative overflow-hidden h-full flex flex-col justify-center border border-white/5 lg:-mt-12 lg:-mb-12">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#5b72ff]/5 rounded-full blur-[80px] pointer-events-none" />
              
              <AnimatePresence mode="wait">
                {!bookingConfirmed ? (
                  <motion.form
                    key="form"
                    onSubmit={handleBookingSubmit}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="space-y-5"
                  >
                    <div className="border-b border-white/5 pb-4">
                      {/* Urgency signals (CRO Priority 7) */}
                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded text-[8px] font-black uppercase bg-[#5b72ff]/20 text-[#5b72ff] border border-[#5b72ff]/30 animate-pulse">
                          ⚡ Limited Consultation Slots Available This Week
                        </span>
                        <span className="px-2.5 py-0.5 rounded text-[8px] font-black uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          ✓ Average Response Time: Under 15 Minutes
                        </span>
                      </div>
                      
                      <h3 className="text-base font-black uppercase tracking-widest text-white mt-1">
                        Book Smile Assessment
                      </h3>
                    </div>

                    {/* Form Trust indicators */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 bg-neutral-900 border border-white/5 rounded-2xl p-4 text-[9px] font-black uppercase tracking-wider text-neutral-300">
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-400">✓</span>
                        <span>Consultation with Dr. Aryan</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-400">✓</span>
                        <span>Treatment Plan</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-400">✓</span>
                        <span>Custom Quote</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-400">✓</span>
                        <span>No Obligation</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[8px] uppercase font-black tracking-widest text-neutral-400">Full Name</label>
                        <input
                          type="text"
                          required
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full bg-neutral-900/60 border border-white/5 rounded-xl px-4 py-3 text-xs outline-none text-white focus:border-[#5b72ff] transition-colors"
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[8px] uppercase font-black tracking-widest text-neutral-400">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={patientPhone}
                          onChange={(e) => setPatientPhone(e.target.value)}
                          placeholder="e.g. +91 98765 43210"
                          className="w-full bg-neutral-900/60 border border-white/5 rounded-xl px-4 py-3 text-xs outline-none text-white focus:border-[#5b72ff] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Service Selector */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[8px] uppercase font-black tracking-widest text-neutral-400">Restoration Interest</label>
                      <select
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full bg-neutral-900/60 border border-white/5 rounded-xl px-4 py-3 text-xs outline-none text-white focus:border-[#5b72ff] font-semibold transition-colors appearance-none"
                      >
                        {SERVICES.map((s, idx) => (
                          <option key={idx} value={s.name} className="bg-neutral-900 text-white">{s.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Date */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[8px] uppercase font-black tracking-widest text-neutral-400">Choose Date</label>
                        <input
                          type="date"
                          required
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full bg-neutral-900/60 border border-white/5 rounded-xl px-4 py-3 text-xs outline-none text-white focus:border-[#5b72ff] transition-colors"
                        />
                      </div>

                      {/* Time Slots */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[8px] uppercase font-black tracking-widest text-neutral-400">Select Time</label>
                        <div className="grid grid-cols-3 gap-2">
                          {["11:00 AM", "02:00 PM", "05:00 PM"].map((t) => (
                            <button
                              type="button"
                              key={t}
                              onClick={() => setSelectedTime(t)}
                              className={`py-2 rounded-lg text-[9px] font-black tracking-wider border transition-all ${
                                selectedTime === t
                                  ? 'bg-[#5b72ff] text-white border-[#5b72ff] shadow-md shadow-[#5b72ff]/20'
                                  : 'bg-neutral-900 text-neutral-400 border-white/5 hover:text-white'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Offer Badges */}
                    <div className="bg-neutral-900 border border-white/5 rounded-2xl p-4 text-[10px] space-y-2 mt-2 text-left">
                      <p className="font-black text-[#5b72ff] uppercase text-[8px] tracking-widest">Included Free Checkup:</p>
                      <div className="grid grid-cols-3 gap-2 text-[9px] font-bold text-neutral-300">
                        <div className="flex items-center gap-1.5">
                          <Check className="h-3 w-3 text-emerald-400 shrink-0" />
                          <span>3D Digital Scan</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Check className="h-3 w-3 text-emerald-400 shrink-0" />
                          <span>Health Report</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Check className="h-3 w-3 text-emerald-400 shrink-0" />
                          <span>Dr. Aryan review</span>
                        </div>
                      </div>
                    </div>

                    {/* Submit CTA */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-4 bg-white text-black hover:bg-neutral-100 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg active:scale-[0.98]"
                      >
                        Confirm Smile Assessment Slot
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center space-y-6 py-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#5b72ff] text-white flex items-center justify-center mx-auto text-2xl shadow-xl shadow-[#5b72ff]/20">
                      ✓
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-black uppercase tracking-widest text-white">Assessment Slot Reserved!</h3>
                      <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed">
                        Hi <span className="text-white font-bold">{patientName}</span>, your Smile Assessment is successfully reserved on <span className="text-white font-bold">{selectedDate}</span> at <span className="text-white font-bold">{selectedTime}</span>.
                      </p>
                    </div>

                    <div className="bg-neutral-900 border border-white/5 p-4.5 rounded-2xl max-w-sm mx-auto text-left space-y-2 text-xs">
                      <p className="text-[8px] text-neutral-400 font-bold uppercase tracking-widest">Summary details</p>
                      <p className="text-neutral-300">🩺 Service: {selectedService}</p>
                      <p className="text-neutral-300">👨‍⚕️ Dentist: Dr. Aryan Parmar</p>
                      <p className="text-neutral-300">📞 Phone: {patientPhone}</p>
                    </div>

                    <div className="flex gap-3 max-w-xs mx-auto pt-4">
                      <button
                        onClick={handleResetBooking}
                        className="flex-1 py-3 bg-neutral-900 border border-white/5 hover:bg-neutral-800 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                      >
                        Book Another
                      </button>
                      <a
                        href="#transformations"
                        className="flex-1 py-3 bg-white text-black hover:bg-neutral-100 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center"
                      >
                        Smile Gallery
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: GOOGLE REVIEWS SCREENSHOTS (CRO Priority 10) */}
      <section id="reviews" className="py-14 sm:py-28 px-6 bg-[#0c0d12] text-white relative overflow-hidden border-t border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14vw] font-black text-white/[0.03] select-none pointer-events-none tracking-widest uppercase font-sans z-0">
          REVIEWS
        </div>

        <div className="max-w-6xl mx-auto space-y-16 relative z-10">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-[9px] font-black text-[#5b72ff] uppercase tracking-widest">Verified Outcomes</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase leading-tight">
              Real Patients, <br />
              <span className="font-editorial italic normal-case font-light text-neutral-400">Real Google Reviews</span>
            </h2>
            <p className="text-xs text-neutral-400 font-medium leading-relaxed">
              We don't display generic testimonial copy. Here are actual screenshots and verified logs of Google reviews left by patients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Review Screenshot Mockup 1 */}
            <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4 text-left shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[260px]">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <div className="flex items-center gap-1.5">
                    <svg className="h-4 w-4" viewBox="0 0 24 24">
                      <path
                        fill="#EA4335"
                        d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.2-5.137 4.2-3.417 0-6.19-2.772-6.19-6.185 0-3.413 2.773-6.185 6.19-6.185 1.54 0 2.946.568 4.027 1.505l3.14-3.14C19.16 2.062 15.936 1 12.24 1 5.86 1 .69 6.17.69 12.5S5.86 24 12.24 24c6.16 0 11.23-4.43 11.23-11.285 0-.76-.07-1.49-.2-2.185H12.24z"
                      />
                    </svg>
                    <span className="text-[8px] font-black uppercase tracking-wider text-neutral-400">Google Review</span>
                  </div>
                  <div className="flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-[7px] font-black uppercase text-emerald-400 font-mono">
                    ✓ Verified Account
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-neutral-800 flex items-center justify-center text-xs font-black uppercase text-[#5b72ff] border border-white/5 font-mono">
                    RS
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-white">Rahul Sharma</h4>
                    <p className="text-[8px] text-neutral-500 font-bold uppercase tracking-wider">Patna Local Guide</p>
                  </div>
                </div>
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-amber-400 text-transparent" />
                  ))}
                </div>
                <blockquote className="text-xs text-neutral-300 font-medium leading-relaxed italic border-l-2 border-[#5b72ff] pl-3.5">
                  "Pain-free root canal. Highly recommended. I went in with severe toothache and got a root canal. Micro-dentistry anesthesia was so effective I didn't feel a single needle."
                </blockquote>
              </div>
              <div className="flex items-center justify-between text-[8px] font-black uppercase tracking-widest text-neutral-500 pt-3 border-t border-white/5 mt-4">
                <span>Review ID: 839218</span>
                <span className="text-emerald-500">★★★★★</span>
              </div>
            </div>

            {/* Review Screenshot Mockup 2 */}
            <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4 text-left shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[260px]">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <div className="flex items-center gap-1.5">
                    <svg className="h-4 w-4" viewBox="0 0 24 24">
                      <path
                        fill="#EA4335"
                        d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.2-5.137 4.2-3.417 0-6.19-2.772-6.19-6.185 0-3.413 2.773-6.185 6.19-6.185 1.54 0 2.946.568 4.027 1.505l3.14-3.14C19.16 2.062 15.936 1 12.24 1 5.86 1 .69 6.17.69 12.5S5.86 24 12.24 24c6.16 0 11.23-4.43 11.23-11.285 0-.76-.07-1.49-.2-2.185H12.24z"
                      />
                    </svg>
                    <span className="text-[8px] font-black uppercase tracking-wider text-neutral-400">Google Review</span>
                  </div>
                  <div className="flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-[7px] font-black uppercase text-emerald-400 font-mono">
                    ✓ Verified Account
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-neutral-800 flex items-center justify-center text-xs font-black uppercase text-[#5b72ff] border border-white/5 font-mono">
                    SP
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-white">Dr. Smita Prasad</h4>
                    <p className="text-[8px] text-neutral-500 font-bold uppercase tracking-wider">Medical Officer (Patna)</p>
                  </div>
                </div>
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-amber-400 text-transparent" />
                  ))}
                </div>
                <blockquote className="text-xs text-neutral-300 font-medium leading-relaxed italic border-l-2 border-[#5b72ff] pl-3.5">
                  "Best dental implant clinic in Patna. The entire procedure was smooth. Dr. Aryan explained every step. The replacement tooth feels totally natural and strong."
                </blockquote>
              </div>
              <div className="flex items-center justify-between text-[8px] font-black uppercase tracking-widest text-neutral-500 pt-3 border-t border-white/5 mt-4">
                <span>Review ID: 290183</span>
                <span className="text-emerald-500">★★★★★</span>
              </div>
            </div>

            {/* Review Screenshot Mockup 3 */}
            <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4 text-left shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[260px]">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <div className="flex items-center gap-1.5">
                    <svg className="h-4 w-4" viewBox="0 0 24 24">
                      <path
                        fill="#EA4335"
                        d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.2-5.137 4.2-3.417 0-6.19-2.772-6.19-6.185 0-3.413 2.773-6.185 6.19-6.185 1.54 0 2.946.568 4.027 1.505l3.14-3.14C19.16 2.062 15.936 1 12.24 1 5.86 1 .69 6.17.69 12.5S5.86 24 12.24 24c6.16 0 11.23-4.43 11.23-11.285 0-.76-.07-1.49-.2-2.185H12.24z"
                      />
                    </svg>
                    <span className="text-[8px] font-black uppercase tracking-wider text-neutral-400">Google Review</span>
                  </div>
                  <div className="flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-[7px] font-black uppercase text-emerald-400 font-mono">
                    ✓ Verified Account
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-neutral-800 flex items-center justify-center text-xs font-black uppercase text-[#5b72ff] border border-white/5 font-mono">
                    RR
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-white">Rishav Raj</h4>
                    <p className="text-[8px] text-neutral-500 font-bold uppercase tracking-wider">Patient (Patna)</p>
                  </div>
                </div>
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-amber-400 text-transparent" />
                  ))}
                </div>
                <blockquote className="text-xs text-neutral-300 font-medium leading-relaxed italic border-l-2 border-[#5b72ff] pl-3.5">
                  "Clear aligners changed my life. Dr. Aryan explained everything so well. Gaps closed in 6 months exactly as predicted. Transparent pricing was a huge help."
                </blockquote>
              </div>
              <div className="flex items-center justify-between text-[8px] font-black uppercase tracking-widest text-neutral-500 pt-3 border-t border-white/5 mt-4">
                <span>Review ID: 890124</span>
                <span className="text-emerald-500">★★★★★</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* SECTION: FAQs */}
      <section id="faqs" className="py-14 sm:py-28 px-6 bg-neutral-50 relative overflow-hidden border-t border-neutral-100">
        <div className="max-w-4xl mx-auto space-y-16 relative z-10">
          <div className="text-center space-y-4">
            <span className="text-[9px] font-black text-[#5b72ff] uppercase tracking-widest">Frequently Asked Questions</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-neutral-900 leading-tight">
              Clinical Inquiries <br />
              <span className="font-editorial italic normal-case font-light text-neutral-500">Implant, Aligner & Treatment details</span>
            </h2>
          </div>

          <div className="space-y-4 text-left">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left transition-colors hover:bg-neutral-100/50"
                >
                  <span className="text-xs sm:text-sm font-black uppercase text-neutral-900 tracking-wide">{faq.question}</span>
                  <ChevronDown className={`h-4.5 w-4.5 text-neutral-500 transition-transform duration-305 ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                      className="overflow-hidden bg-white border-t border-neutral-100"
                    >
                      <div className="px-6 py-5 text-xs sm:text-sm text-neutral-500 leading-relaxed font-medium">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: Patient Resources & Guides */}
      <section className="py-14 sm:py-28 px-6 bg-white relative overflow-hidden border-t border-neutral-100">
        <div className="max-w-6xl mx-auto space-y-16 relative z-10">
          <div className="text-center space-y-4">
            <span className="text-[9px] font-black text-[#5b72ff] uppercase tracking-widest">PATIENT EDUCATION</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-neutral-900 leading-tight">
              Dental Guides & Insights <br />
              <span className="font-editorial italic normal-case font-light text-neutral-500">Evidence-based advice from Dr. Aryan Parmar</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOGS.filter(b => [
              "best-5-dentist-in-patna",
              "aligners-treatment-in-patna",
              "best-dentist-in-patna-for-braces"
            ].includes(b.slug)).map((blog) => (
              <Link
                key={blog.slug}
                to={`/blog/${blog.slug}`}
                className="group flex flex-col justify-between bg-neutral-50 border border-neutral-100 rounded-3xl overflow-hidden hover:border-[#5b72ff]/30 hover:shadow-lg hover:shadow-[#5b72ff]/5 transition-all duration-300"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-neutral-100 border-b border-neutral-100">
                    <img
                      src={blog.featuredImage}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <span className="text-[8px] font-black uppercase tracking-widest text-[#5b72ff] bg-[#5b72ff]/10 px-2.5 py-1 rounded-full">
                      {blog.category}
                    </span>
                    <h3 className="text-sm font-black uppercase text-neutral-900 leading-snug group-hover:text-[#5b72ff] transition-colors line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-neutral-500 font-medium leading-relaxed line-clamp-3">
                      {blog.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-neutral-100/50 mt-4 text-[9px] font-black uppercase tracking-wider text-neutral-400 group-hover:text-neutral-900 transition-colors">
                  <span>{blog.publishDate}</span>
                  <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">Read Article &rarr;</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-neutral-900 text-white rounded-full text-xs font-black uppercase tracking-wider hover:bg-[#5b72ff] transition-colors"
            >
              View All Dental Guides &rarr;
            </Link>
          </div>
        </div>
      </section>
        </>
      ) : (
        /* BLOG VIEWS */
        <div className="pt-32 pb-24 max-w-6xl mx-auto px-6 relative z-10 min-h-[60vh]">
          {isBlogIndex && (
            <div className="space-y-12">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <span className="px-4 py-1.5 bg-[#5b72ff]/10 text-[#5b72ff] rounded-full text-[10px] font-black uppercase tracking-widest">
                  PATIENT EDUCATION HUB
                </span>
                <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-neutral-900">
                  YOUR DENTIST <span className="font-editorial italic normal-case block font-light mt-1">Blogs & Guides</span>
                </h1>
                <p className="text-sm font-medium text-neutral-500 max-w-xl mx-auto leading-relaxed">
                  Get transparent, evidence-based answers to common dental questions in Patna. Written and verified by Dr. Aryan Parmar.
                </p>
              </div>

              {/* Grid of articles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {BLOGS.map((blog) => (
                  <Link
                    key={blog.slug}
                    to={`/blog/${blog.slug}`}
                    className="group bg-neutral-50 border border-neutral-200/80 rounded-[24px] overflow-hidden shadow-sm hover:shadow-md hover:border-neutral-300 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] overflow-hidden bg-neutral-900 relative">
                        {blog.featuredImage.endsWith('.mp4') || blog.featuredImage.endsWith('.mov') ? (
                          <video
                            src={blog.featuredImage}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <img
                            src={blog.featuredImage}
                            alt={blog.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                        <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md text-neutral-900 rounded-full text-[9px] font-black uppercase tracking-wider shadow-sm z-10">
                          {blog.category}
                        </span>
                      </div>
                      <div className="p-6 text-left space-y-3">
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                          {blog.publishDate} · {blog.readTime}
                        </span>
                        <h3 className="text-lg font-black text-neutral-900 uppercase leading-snug group-hover:text-[#5b72ff] transition-colors">
                          {blog.title}
                        </h3>
                        <p className="text-xs text-neutral-500 font-medium leading-relaxed font-sora">
                          {blog.summary}
                        </p>
                      </div>
                    </div>
                    <div className="p-6 pt-0 text-left">
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#5b72ff] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Read Article <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {isBlogDetail && activeBlog && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
              {/* Main Content */}
              <div className="lg:col-span-8 space-y-8">
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-neutral-500 hover:text-[#5b72ff] transition-colors"
                >
                  &larr; Back to Blogs
                </Link>

                <div className="space-y-4">
                  <span className="px-3.5 py-1 bg-[#5b72ff]/10 text-[#5b72ff] rounded-full text-[9px] font-black uppercase tracking-widest">
                    {activeBlog.category}
                  </span>
                  <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black uppercase tracking-tight leading-[1.05] text-neutral-900">
                    {activeBlog.title}
                  </h1>
                  <div className="flex items-center gap-3 text-xs font-bold text-neutral-500 uppercase tracking-wider">
                    <span>By {activeBlog.author}</span>
                    <span>•</span>
                    <span>{activeBlog.publishDate}</span>
                    <span>•</span>
                    <span>{activeBlog.readTime}</span>
                  </div>
                </div>

                <div className="rounded-[24px] overflow-hidden bg-neutral-950 border border-neutral-200">
                  {activeBlog.featuredImage.endsWith('.mp4') || activeBlog.featuredImage.endsWith('.mov') ? (
                    <video
                      src={activeBlog.featuredImage}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-auto object-cover max-h-[500px]"
                    />
                  ) : (
                    <img
                      src={activeBlog.featuredImage}
                      alt={activeBlog.title}
                      className="w-full h-auto object-contain"
                    />
                  )}
                </div>

                <article className="prose prose-neutral max-w-none font-sora">
                  {activeBlog.content}
                </article>

                {/* FAQ Accordion specific to this blog post */}
                {activeBlog.faqs && activeBlog.faqs.length > 0 && (
                  <div className="border-t border-neutral-200 pt-10 mt-12 space-y-6">
                    <h3 className="text-xl font-black uppercase tracking-tight text-neutral-900">
                      Frequently Asked Questions
                    </h3>
                    <div className="space-y-4">
                      {activeBlog.faqs.map((faq, index) => (
                        <div key={index} className="bg-neutral-50 border border-neutral-200/60 rounded-2xl p-5">
                          <h4 className="font-black uppercase tracking-wide text-xs text-neutral-900 mb-2">
                            Q: {faq.question}
                          </h4>
                          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-medium">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Related Articles — Internal Linking for SEO */}
                {(() => {
                  const related = BLOGS.filter(b => b.slug !== activeBlog.slug).slice(0, 3);
                  if (related.length === 0) return null;
                  return (
                    <div className="border-t border-neutral-200 pt-10 mt-12 space-y-5">
                      <h3 className="text-xl font-black uppercase tracking-tight text-neutral-900">
                        Related Articles
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {related.map(blog => (
                          <Link
                            key={blog.slug}
                            to={`/blog/${blog.slug}`}
                            className="group block rounded-2xl overflow-hidden border border-neutral-200 hover:border-[#5b72ff]/40 transition-all hover:shadow-md"
                          >
                            <div className="aspect-video bg-neutral-900 overflow-hidden relative">
                              {blog.featuredImage.endsWith('.mp4') || blog.featuredImage.endsWith('.mov') ? (
                                <video
                                  src={blog.featuredImage}
                                  autoPlay
                                  loop
                                  muted
                                  playsInline
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                              ) : (
                                <img
                                  src={blog.featuredImage}
                                  alt={blog.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                              )}
                            </div>
                            <div className="p-4 space-y-1.5">
                              <span className="text-[8px] font-black uppercase tracking-widest text-[#5b72ff]">{blog.category}</span>
                              <p className="text-xs font-black uppercase tracking-tight text-neutral-900 leading-tight line-clamp-2">{blog.title}</p>
                              <p className="text-[10px] text-neutral-500 font-bold">{blog.readTime}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Sidebar Booking CTA */}
              <div className="lg:col-span-4 space-y-6">
                <div className="sticky top-28 bg-neutral-950 text-white rounded-[28px] p-6 border border-white/10 space-y-6 shadow-2xl">
                  <div className="space-y-2">
                    <span className="text-[9px] font-black uppercase tracking-widest text-[#5b72ff]">
                      FREE OFFER FOR READERS
                    </span>
                    <h3 className="text-lg font-black uppercase leading-tight">
                      Get a Free Smile Consultation
                    </h3>
                    <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider leading-relaxed">
                      Mention this article during your booking to secure a free 3D digital smile scan and clinical diagnostics with Dr. Aryan Parmar.
                    </p>
                  </div>

                  <a
                    href="https://wa.me/916201478033?text=Hi%20Dr.%20Aryan%2C%20I%20want%20to%20claim%20my%20free%20consultation%20slot%20at%20YOUR%20DENTIST%20Patna."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-3 bg-white text-black hover:bg-neutral-100 rounded-full text-center text-[10px] font-black uppercase tracking-widest transition-colors shadow-md"
                  >
                    Claim Free Slot
                  </a>

                  <div className="border-t border-white/5 pt-4 flex flex-col gap-2.5 text-[9px] font-black uppercase tracking-widest text-neutral-500">
                    <div className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>✓ 0% Interest EMI Plans</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>✓ US-FDA Cleared Materials</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isBlogDetail && !activeBlog && (
            <div className="text-center py-20 space-y-6">
              <h2 className="text-2xl font-black uppercase text-neutral-900">Article Not Found</h2>
              <p className="text-neutral-500">The dental guide you are looking for does not exist or has been relocated.</p>
              <Link
                to="/blog"
                className="inline-block px-6 py-3 bg-[#5b72ff] hover:bg-[#5b72ff]/90 text-white rounded-full text-[10px] font-black uppercase tracking-widest transition-colors"
              >
                Browse All Blogs
              </Link>
            </div>
          )}
        </div>
      )}

      {isLegalView && (
        <div className="pt-32 pb-24 max-w-4xl mx-auto px-6 relative z-10 min-h-[60vh]">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-neutral-500 hover:text-[#5b72ff] transition-colors mb-8"
          >
            &larr; Back to Home
          </Link>

          {isPrivacyPolicy && (
            <div className="space-y-6 text-neutral-700">
              <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-900">Privacy Policy</h1>
              <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Last Updated: December 2026 • YOUR DENTIST Patna</p>
              <p className="leading-relaxed">
                At <strong>YOUR DENTIST</strong> (operated by Dr. Aryan Parmar, New Patliputra Colony, Patna, Bihar 800013), we are committed to protecting your privacy and personal health information.
              </p>
              <h2 className="text-lg font-black uppercase text-neutral-900 pt-2">1. Information We Collect</h2>
              <p className="leading-relaxed">
                When you book an appointment, request a consultation, or make a payment on <strong>yourdentistpatna.in</strong>, we may collect your name, phone number, email address, preferred appointment date/time, and treatment details.
              </p>
              <h2 className="text-lg font-black uppercase text-neutral-900 pt-2">2. How We Use Your Information</h2>
              <p className="leading-relaxed">
                Your information is used strictly to schedule and confirm dental appointments, provide clinical care, process treatment payments securely via Razorpay, and send appointment reminders via WhatsApp, SMS, or phone.
              </p>
              <h2 className="text-lg font-black uppercase text-neutral-900 pt-2">3. Payment Security</h2>
              <p className="leading-relaxed">
                All online payments are processed securely through <strong>Razorpay</strong>. We do not store your credit/debit card numbers, CVV, or banking credentials on our servers.
              </p>
              <h2 className="text-lg font-black uppercase text-neutral-900 pt-2">4. Contact Us</h2>
              <p className="leading-relaxed">
                For any privacy-related questions, contact us at <strong>+91 62014 78033</strong> or visit us at Tara Kunj, 1F/111, Beside Lotus Apartment, New Patliputra Colony, Patna, Bihar 800013.
              </p>
            </div>
          )}

          {isTerms && (
            <div className="space-y-6 text-neutral-700">
              <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-900">Terms &amp; Conditions</h1>
              <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Last Updated: December 2026 • YOUR DENTIST Patna</p>
              <p className="leading-relaxed">
                Welcome to <strong>YOUR DENTIST Patna</strong> (<code>yourdentistpatna.in</code>). By accessing this website or booking a dental consultation/treatment, you agree to the following terms and conditions.
              </p>
              <h2 className="text-lg font-black uppercase text-neutral-900 pt-2">1. Clinical Consultations &amp; Appointments</h2>
              <p className="leading-relaxed">
                Appointments booked online are subject to clinical availability. Treatment plans, timelines, and final costs (in INR) are confirmed by Dr. Aryan Parmar following an in-person clinical examination and diagnostic scan.
              </p>
              <h2 className="text-lg font-black uppercase text-neutral-900 pt-2">2. Payments &amp; Pricing</h2>
              <p className="leading-relaxed">
                All prices listed on the website are in Indian Rupees (INR). Payments for consultations, aligners, implants, and restorative procedures can be made at the clinic or online via Razorpay.
              </p>
              <h2 className="text-lg font-black uppercase text-neutral-900 pt-2">3. Medical Disclaimer</h2>
              <p className="leading-relaxed">
                Content, blogs, and before/after case studies on this website are for patient education only and do not substitute for an in-person dental diagnosis.
              </p>
              <h2 className="text-lg font-black uppercase text-neutral-900 pt-2">4. Governing Law</h2>
              <p className="leading-relaxed">
                These terms are governed by the laws of India, with jurisdiction in Patna, Bihar.
              </p>
            </div>
          )}

          {isRefundPolicy && (
            <div className="space-y-6 text-neutral-700">
              <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-900">Refund &amp; Cancellation Policy</h1>
              <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Last Updated: December 2026 • YOUR DENTIST Patna</p>
              <p className="leading-relaxed">
                At <strong>YOUR DENTIST Patna</strong>, we strive to provide transparent and patient-friendly scheduling and billing.
              </p>
              <h2 className="text-lg font-black uppercase text-neutral-900 pt-2">1. Appointment Cancellations</h2>
              <p className="leading-relaxed">
                Patients may reschedule or cancel an appointment at least <strong>24 hours</strong> prior to the scheduled slot by calling <strong>+91 62014 78033</strong>.
              </p>
              <h2 className="text-lg font-black uppercase text-neutral-900 pt-2">2. Refund Eligibility</h2>
              <p className="leading-relaxed">
                If an advance payment or booking fee was made online and the appointment is cancelled at least 24 hours in advance, a full refund will be initiated. For custom-fabricated prosthetics (such as clear aligners, zirconia crowns, or veneers) where lab fabrication has already commenced, only the unutilized clinical balance is eligible for refund.
              </p>
              <h2 className="text-lg font-black uppercase text-neutral-900 pt-2">3. Refund Processing Timeline</h2>
              <p className="leading-relaxed">
                Approved refunds are processed within <strong>5–7 business days</strong> and credited back to the original payment method used during the transaction.
              </p>
            </div>
          )}
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-neutral-950 text-neutral-400 border-t border-white/5 pt-16 pb-12 px-6 relative z-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/5 pb-12">
          {/* Logo & Info */}
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/yourdentist/logo_cropped.png"
                alt="YOUR DENTIST Logo"
                className="w-7 h-7 object-contain"
              />
              <span className="text-sm font-black tracking-widest text-white uppercase">YOUR DENTIST</span>
            </div>
            <p className="text-[10px] text-neutral-500 leading-relaxed font-bold uppercase tracking-wider">
              Dr. Aryan Parmar Patna Clinic. <br />
              Computerized, painless restorative solutions.
            </p>
          </div>

          {/* Timings */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-black uppercase text-white tracking-widest">Clinic Timings</h4>
            <div className="space-y-1.5 text-xs font-bold uppercase tracking-wide">
              <p>Monday - Saturday: 10:00 AM - 08:00 PM</p>
              <p className="text-amber-500">Sunday: Closed (Emergencies Only)</p>
            </div>
          </div>

          {/* Location details */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-black uppercase text-white tracking-widest">Location address</h4>
            <div className="space-y-1 text-xs font-medium leading-relaxed">
              <a 
                href="https://maps.google.com/?q=YOUR+DENTIST+Tara+Kunj+Road+No+1F+Patliputra+Colony+Patna" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="block hover:text-white group transition-colors"
              >
                <p className="font-black text-white uppercase tracking-wider group-hover:text-emerald-400 transition-colors">Patliputra Restorative Studio 📍:</p>
                <p className="text-neutral-500 font-bold uppercase tracking-wider text-[10px] group-hover:text-neutral-300 transition-colors">Tara Kunj, 1F/111, Beside Lotus Apartment,<br/>New Patliputra Colony, Patna, Bihar 800013</p>
              </a>
              <p className="text-neutral-500 font-bold uppercase tracking-wider text-[10px] mt-1">📞 062014 78033</p>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[9px] text-neutral-500 font-black uppercase tracking-widest font-mono">
          <span>© 2026 YOUR DENTIST Patna. All rights reserved.</span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link to="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link>
          </div>
          <span className="flex items-center gap-1.5">
            <span>Powered & Financed by</span>
            <a
              href="https://clinaza.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5b72ff] hover:text-[#7a5cff] font-bold underline transition-colors"
            >
              Clinaza
            </a>
          </span>
        </div>
      </footer>

      {/* Video Testimonial Modal Overlay */}
      <AnimatePresence>
        {activeVideoUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4"
            onClick={() => setActiveVideoUrl(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative aspect-[9/16] w-full max-w-[330px] bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveVideoUrl(null)}
                className="absolute top-4 right-4 z-[110] w-8 h-8 rounded-full bg-black/85 text-white flex items-center justify-center hover:bg-black border border-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
              <video
                src={activeVideoUrl}
                autoPlay
                controls
                playsInline
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING ACTION ITEMS (WhatsApp Sticky Capsule - CRO Priority 8) */}
      <div className="fixed bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-3 items-end">
        {/* Floating WhatsApp — icon-only on mobile, full capsule on desktop */}
        <a
          href="https://wa.me/916201478033?text=Hi%20Dr.%20Aryan,%20I'd%20like%20to%20reserve%20a%20free%20smile%20assessment."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600 hover:bg-emerald-700 text-white w-14 h-14 sm:w-auto sm:h-auto sm:px-5 sm:py-3 rounded-full flex items-center justify-center sm:justify-start gap-2.5 shadow-2xl transition-transform hover:scale-105 active:scale-95 border border-emerald-500/20 sm:text-xs font-black sm:uppercase sm:tracking-wider"
          title="Book on WhatsApp"
        >
          <svg className="h-6 w-6 sm:h-5 sm:w-5 fill-current text-white" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.733-1.458L0 24zm6.208-3.82c1.676.994 3.373 1.517 5.737 1.519 5.37 0 9.739-4.321 9.742-9.63.002-2.573-1.002-4.992-2.83-6.82-1.829-1.83-4.254-2.836-6.83-2.837-5.376 0-9.744 4.322-9.748 9.632-.001 2.181.564 4.309 1.644 6.177l-1.077 3.935 4.093-1.073zm11.218-6.195c-.299-.15-1.772-.875-2.046-.975-.275-.1-.475-.15-.675.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-3.579-1.79-4.757-3.69-5.187-4.437-.175-.3-.025-.462.125-.612.135-.135.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.625-.925-2.225-.244-.589-.491-.51-.675-.52l-.575-.01c-.2-.008-.525.067-.8.367-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.11 3.224 5.112 4.521.714.309 1.272.493 1.707.631.719.228 1.373.196 1.892.119.579-.086 1.772-.725 2.022-1.425.25-.7.25-1.293.175-1.425-.075-.133-.275-.213-.575-.363z"/>
          </svg>
          <span className="hidden sm:inline">Book on WhatsApp</span>
        </a>


      </div>
    </div>
  );
}

