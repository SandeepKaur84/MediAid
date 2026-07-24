import appointment_img from "./appointment_img.png";
import header_img from "./header_img.png";
import group_profiles from "./group_profiles.png";
import profile_pic from "./profile_pic.png";
import contact_image from "./contact_image.png";
import about_image from "./about_image.png";
import logo from "./logo.svg";
import dropdown_icon from "./dropdown_icon.svg";
import menu_icon from "./menu_icon.svg";
import cross_icon from "./cross_icon.png";
import chats_icon from "./chats_icon.svg";
import verified_icon from "./verified_icon.svg";
import arrow_icon from "./arrow_icon.svg";
import info_icon from "./info_icon.svg";
import upload_icon from "./upload_icon.png";
import stripe_logo from "./stripe_logo.png";
import razorpay_logo from "./razorpay_logo.png";
import doc1 from "./doc1.png";
import doc2 from "./doc2.png";
import doc3 from "./doc3.png";
import doc4 from "./doc4.png";
import doc5 from "./doc5.png";
import doc6 from "./doc6.png";
import doc7 from "./doc7.png";
import doc8 from "./doc8.png";
import doc9 from "./doc9.png";
import doc10 from "./doc10.png";
import doc11 from "./doc11.png";
import doc12 from "./doc12.png";
import doc13 from "./doc13.png";
import doc14 from "./doc14.png";
import doc15 from "./doc15.png";
import Dermatologist from "./Dermatologist.svg";
import Gastroenterologist from "./Gastroenterologist.svg";
import General_physician from "./General_physician.svg";
import Gynecologist from "./Gynecologist.svg";
import Neurologist from "./Neurologist.svg";
import Pediatricians from "./Pediatricians.svg";

export const assets = {
  appointment_img,
  header_img,
  group_profiles,
  logo,
  chats_icon,
  verified_icon,
  info_icon,
  profile_pic,
  arrow_icon,
  contact_image,
  about_image,
  menu_icon,
  cross_icon,
  dropdown_icon,
  upload_icon,
  stripe_logo,
  razorpay_logo,
};

export const specialityData = [
  {
    speciality: "General physician",
    image: General_physician,
  },
  {
    speciality: "Gynecologist",
    image: Gynecologist,
  },
  {
    speciality: "Dermatologist",
    image: Dermatologist,
  },
  {
    speciality: "Pediatricians",
    image: Pediatricians,
  },
  {
    speciality: "Neurologist",
    image: Neurologist,
  },
  {
    speciality: "Gastroenterologist",
    image: Gastroenterologist,
  },
];

export const doctors = [
  {
    _id: "doc1",
    name: "Dr. Ananya Sharma",
    image: doc1,
    speciality: "General physician",
    degree: "MBBS, MD (General Medicine)",
    experience: "12 Years",
    about:
      "Dr. Ananya Sharma is an experienced General Physician specializing in preventive healthcare, diabetes management, hypertension, seasonal illnesses, and routine health checkups. She believes in early diagnosis and patient-centered treatment to ensure long-term wellness.",
    fees: 800,
    address: {
      line1: "Apollo Hospital",
      line2: "Sector 26, Chandigarh",
    },
  },

  {
    _id: "doc2",
    name: "Dr. Neha Gupta",
    image: doc2,
    speciality: "Gynecologist",
    degree: "MBBS, MS (Obstetrics & Gynecology)",
    experience: "10 Years",
    about:
      "Dr. Neha Gupta provides comprehensive womens healthcare including pregnancy care, infertility consultation, menstrual disorders, PCOS management, and high-risk pregnancy treatment with compassionate patient care.",
    fees: 1000,
    address: {
      line1: "Fortis Hospital",
      line2: "Mohali, Punjab",
    },
  },

  {
    _id: "doc3",
    name: "Dr. Priya Kapoor",
    image: doc3,
    speciality: "Dermatologist",
    degree: "MBBS, MD (Dermatology)",
    experience: "8 Years",
    about:
      "Dr. Priya Kapoor specializes in acne treatment, pigmentation, eczema, fungal infections, psoriasis, hair fall treatment, anti-aging procedures, and cosmetic dermatology using modern techniques.",
    fees: 900,
    address: {
      line1: "Max Super Speciality Hospital",
      line2: "Saket, New Delhi",
    },
  },

  {
    _id: "doc4",
    name: "Dr. Arjun Verma",
    image: doc4,
    speciality: "Pediatricians",
    degree: "MBBS, MD (Pediatrics)",
    experience: "15 Years",
    about:
      "Dr. Arjun Verma is a trusted pediatrician with expertise in newborn care, child nutrition, vaccinations, infectious diseases, developmental assessments, and adolescent healthcare.",
    fees: 700,
    address: {
      line1: "Rainbow Children's Hospital",
      line2: "Gurugram, Haryana",
    },
  },

  {
    _id: "doc5",
    name: "Dr. Vikram Singh",
    image: doc5,
    speciality: "Neurologist",
    degree: "MBBS, MD, DM (Neurology)",
    experience: "16 Years",
    about:
      "Dr. Vikram Singh is an expert neurologist treating migraine, epilepsy, Parkinson's disease, stroke rehabilitation, nerve disorders, dizziness, memory disorders, and other neurological conditions.",
    fees: 1500,
    address: {
      line1: "Medanta - The Medicity",
      line2: "Gurugram, Haryana",
    },
  },
  {
    _id: "doc6",
    name: "Dr. Meera Iyer",
    image: doc6,
    speciality: "Neurologist",
    degree: "MBBS, MD, DM (Neurology)",
    experience: "14 Years",
    about:
      "Dr. Meera Iyer specializes in treating epilepsy, multiple sclerosis, stroke, headaches, neuropathy, and movement disorders. She is known for her accurate diagnosis and patient-friendly approach.",
    fees: 1400,
    address: {
      line1: "AIIMS",
      line2: "New Delhi",
    },
  },

  {
    _id: "doc7",
    name: "Dr. Rohit Malhotra",
    image: doc7,
    speciality: "General physician",
    degree: "MBBS, MD (Internal Medicine)",
    experience: "9 Years",
    about:
      "Dr. Rohit Malhotra provides treatment for fever, infections, thyroid disorders, diabetes, hypertension, respiratory illnesses, and preventive health checkups with evidence-based medical care.",
    fees: 700,
    address: {
      line1: "Paras Hospital",
      line2: "Gurugram, Haryana",
    },
  },

  {
    _id: "doc8",
    name: "Dr. Sneha Nair",
    image: doc8,
    speciality: "Gynecologist",
    degree: "MBBS, DGO, MS (Gynecology)",
    experience: "11 Years",
    about:
      "Dr. Sneha Nair offers specialized care in pregnancy management, infertility, menopause, laparoscopic gynecological surgeries, PCOS treatment, and adolescent gynecology.",
    fees: 1100,
    address: {
      line1: "Cloudnine Hospital",
      line2: "Bengaluru, Karnataka",
    },
  },

  {
    _id: "doc9",
    name: "Dr. Kavita Joshi",
    image: doc9,
    speciality: "Dermatologist",
    degree: "MBBS, MD (Dermatology)",
    experience: "13 Years",
    about:
      "Dr. Kavita Joshi specializes in skin allergies, pigmentation, acne scars, laser treatments, fungal infections, cosmetic dermatology, and advanced hair restoration procedures.",
    fees: 950,
    address: {
      line1: "Kokilaben Dhirubhai Ambani Hospital",
      line2: "Mumbai, Maharashtra",
    },
  },

  {
    _id: "doc10",
    name: "Dr. Aditya Khanna",
    image: doc10,
    speciality: "Pediatricians",
    degree: "MBBS, MD (Pediatrics)",
    experience: "17 Years",
    about:
      "Dr. Aditya Khanna has extensive experience in child healthcare, vaccinations, asthma management, nutrition counseling, growth monitoring, and treatment of childhood infections.",
    fees: 850,
    address: {
      line1: "Sir Ganga Ram Hospital",
      line2: "New Delhi",
    },
  },
  {
    _id: "doc11",
    name: "Dr. Nidhi Arora",
    image: doc11,
    speciality: "Neurologist",
    degree: "MBBS, MD, DM (Neurology)",
    experience: "18 Years",
    about:
      "Dr. Nidhi Arora specializes in diagnosing and treating epilepsy, Parkinson’s disease, Alzheimer’s disease, stroke, nerve disorders, and chronic headaches. She is dedicated to providing personalized neurological care using the latest medical advancements.",
    fees: 1500,
    address: {
      line1: "Fortis Memorial Research Institute",
      line2: "Gurugram, Haryana",
    },
  },

  {
    _id: "doc12",
    name: "Dr. Karan Batra",
    image: doc12,
    speciality: "Neurologist",
    degree: "MBBS, MD, DNB (Neurology)",
    experience: "11 Years",
    about:
      "Dr. Karan Batra has extensive experience in treating migraines, epilepsy, spinal cord disorders, neuropathy, dizziness, and movement disorders. He focuses on accurate diagnosis and long-term patient care.",
    fees: 1300,
    address: {
      line1: "Artemis Hospital",
      line2: "Gurugram, Haryana",
    },
  },

  {
    _id: "doc13",
    name: "Dr. Rajesh Mehta",
    image: doc13,
    speciality: "General physician",
    degree: "MBBS, MD (General Medicine)",
    experience: "20 Years",
    about:
      "Dr. Rajesh Mehta is a senior consultant in internal medicine with expertise in diabetes, hypertension, infectious diseases, thyroid disorders, preventive healthcare, and lifestyle disease management.",
    fees: 900,
    address: {
      line1: "BLK-Max Super Speciality Hospital",
      line2: "New Delhi",
    },
  },

  {
    _id: "doc14",
    name: "Dr. Pooja Sethi",
    image: doc14,
    speciality: "Gynecologist",
    degree: "MBBS, MS (Obstetrics & Gynecology)",
    experience: "14 Years",
    about:
      "Dr. Pooja Sethi specializes in high-risk pregnancies, infertility treatment, menstrual disorders, laparoscopic gynecological surgeries, menopause care, and women’s reproductive health.",
    fees: 1200,
    address: {
      line1: "Manipal Hospital",
      line2: "Dwarka, New Delhi",
    },
  },

  {
    _id: "doc15",
    name: "Dr. Rhea Malhotra",
    image: doc15,
    speciality: "Dermatologist",
    degree: "MBBS, MD (Dermatology)",
    experience: "9 Years",
    about:
      "Dr. Rhea Malhotra specializes in acne treatment, eczema, psoriasis, skin allergies, pigmentation, laser procedures, anti-aging treatments, and hair restoration therapies. She is committed to delivering personalized skincare solutions.",
    fees: 1000,
    address: {
      line1: "Max Super Speciality Hospital",
      line2: "Noida, Uttar Pradesh",
    },
  },
];
