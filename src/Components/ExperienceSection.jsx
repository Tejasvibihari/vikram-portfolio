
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
// Experience Section
const ExperienceSection = () => {
    const experiences = [
        {
            title: "Founder & CEO",
            company: "Majesta Beverages Pvt. Ltd",
            points: [
                "Building premium-quality beverages",
                "Innovation-driven product development",
                "Customer satisfaction focus"
            ],
            current: true
        },
        {
            title: "Operations Manager",
            company: "Repairo Moto",
            points: [
                "Promoted from Telecaller to Operations Manager in 6 months",
                "Handled marketing, sales & operations",
                "Designed booking-to-service workflow",
                "Built mechanic onboarding & quality checklist",
                "Created marketing posters & WhatsApp automation",
                "Improved turnaround time & customer repeat rate"
            ]
        },
        {
            title: "Marketing Team Leader",
            company: "Smart Bazaar",
            points: [
                "Supervised marketing team",
                "Managed pamphlet distribution reporting",
                "Ensured customer engagement"
            ]
        },
        {
            title: "Team Builder",
            company: "Herbalife",
            points: [
                "Managed registrations",
                "Led manpower teams",
                "Coordinated marketing activities"
            ]
        },
        {
            title: "Awareness Volunteer",
            company: "Pehel (World Diabetes Foundation)",
            points: [
                "Public awareness campaigns",
                "Increased event footfall"
            ]
        },
        {
            title: "Event Volunteer",
            company: "Multiple Events",
            points: [
                "Event coordination",
                "Crowd handling"
            ]
        }
    ];

    return (
        <section id="experience" className="py-20 bg-slate-800">
            <div className="container mx-auto px-6">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                    >
                        Experience
                    </motion.h2>

                    <div className="max-w-5xl mx-auto space-y-8">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                whileHover={{ scale: 1.02 }}
                                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-white/10 shadow-xl"
                            >
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                                        <Briefcase className="text-white" size={24} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center gap-3 mb-2">
                                            <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                                            {exp.current && (
                                                <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm rounded-full font-semibold">
                                                    Current
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-purple-300 font-semibold text-lg">{exp.company}</p>
                                    </div>
                                </div>
                                <ul className="space-y-2 ml-16">
                                    {exp.points.map((point, i) => (
                                        <li key={i} className="text-gray-300 flex items-start gap-2">
                                            <span className="text-purple-400 mt-1">•</span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
export default ExperienceSection;