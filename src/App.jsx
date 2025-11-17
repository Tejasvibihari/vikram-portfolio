import HeroSection from './Components/HeroSection';
import AboutSection from './Components/AboutSection';
import EducationSection from './Components/EducationSection';
import ExperienceSection from './Components/ExperienceSection';
import SkillsSection from './Components/SkillsSection';
import SocialSection from './Components/SocialSection';
import ContactSection from './Components/ContactSection';
import Footer from './Components/Footer';
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone, MapPin, Download, Github, Linkedin, Twitter, Instagram, Facebook, Menu, X, Award, Briefcase, GraduationCap, Target } from 'lucide-react';


// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

// Main App Component
export default function App() {
  return (
    <div className="bg-slate-900 text-white">
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <ExperienceSection />
      <SkillsSection />
      <SocialSection />
      <ContactSection />
      <Footer />
    </div>
  );
}