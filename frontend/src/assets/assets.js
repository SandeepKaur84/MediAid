import logo from "./logo.svg";
import { makeAvatar } from "../utils/avatar";
import Dermatologist from "./Dermatologist.svg";
import Gastroenterologist from "./Gastroenterologist.svg";
import General_physician from "./General_physician.svg";
import Gynecologist from "./Gynecologist.svg";
import Neurologist from "./Neurologist.svg";
import Pediatricians from "./Pediatricians.svg";

export const assets = { logo };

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
    image: makeAvatar({ skin: 1, hairStyle: "long", hairColor: "black", bg: 0, scrubs: 0 }),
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
    image: makeAvatar({ skin: 0, hairStyle: "bun", hairColor: "darkBrown", bg: 2, scrubs: 3, glasses: true }),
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
    image: makeAvatar({ skin: 2, hairStyle: "bob", hairColor: "black", bg: 3, scrubs: 2 }),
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
    image: makeAvatar({ skin: 1, hairStyle: "side", hairColor: "black", bg: 1, scrubs: 1, glasses: true }),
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
    image: makeAvatar({ skin: 2, hairStyle: "short", hairColor: "black", bg: 4, scrubs: 4, beard: true }),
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
    image: makeAvatar({ skin: 3, hairStyle: "long", hairColor: "black", bg: 5, scrubs: 5 }),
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
    image: makeAvatar({ skin: 0, hairStyle: "side", hairColor: "brown", bg: 6, scrubs: 0 }),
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
    image: makeAvatar({ skin: 2, hairStyle: "bun", hairColor: "black", bg: 7, scrubs: 6 }),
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
    image: makeAvatar({ skin: 1, hairStyle: "bob", hairColor: "darkBrown", bg: 1, scrubs: 3, glasses: true }),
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
    image: makeAvatar({ skin: 3, hairStyle: "short", hairColor: "black", bg: 2, scrubs: 1 }),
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
    image: makeAvatar({ skin: 0, hairStyle: "long", hairColor: "brown", bg: 4, scrubs: 0 }),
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
    image: makeAvatar({ skin: 2, hairStyle: "side", hairColor: "darkBrown", bg: 5, scrubs: 2, beard: true }),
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
    image: makeAvatar({ skin: 1, hairStyle: "bald", hairColor: "grey", bg: 3, scrubs: 4, glasses: true, beard: true }),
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
    image: makeAvatar({ skin: 4, hairStyle: "bun", hairColor: "black", bg: 6, scrubs: 5 }),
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
    image: makeAvatar({ skin: 1, hairStyle: "long", hairColor: "darkBrown", bg: 7, scrubs: 6, glasses: true }),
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
