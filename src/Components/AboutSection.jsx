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
// About Section
const AboutSection = () => {
    return (
        <section id="about" className="py-20 bg-slate-900">
            <div className="container mx-auto px-6">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="max-w-4xl mx-auto"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                    >
                        About Me
                    </motion.h2>

                    <motion.div
                        variants={fadeInUp}
                        className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl"
                    >
                        <p className="text-gray-300 text-lg leading-relaxed">
                            Vikram Raj is a young and dynamic entrepreneur from Patna with strong leadership qualities and hands-on experience in marketing, operations, and team management. He has worked across multiple industries—wellness, retail, healthcare, and mobility services. Currently, he is the <span className="text-purple-400 font-semibold">Founder & CEO of Majesta Beverages Pvt. Ltd</span>, building premium-quality beverages with innovation and customer satisfaction at the core.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
export default AboutSection;