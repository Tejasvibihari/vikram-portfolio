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
// Education Section
const EducationSection = () => {
    const education = [
        {
            degree: "10th Grade",
            institution: "Holy Mission Senior Secondary School",
            location: "Khagaul, Danapur, Patna",
            icon: <GraduationCap className="text-purple-400" size={24} />
        },
        {
            degree: "12th (I.Com)",
            institution: "BD College",
            location: "Mithapur, Patna",
            icon: <GraduationCap className="text-pink-400" size={24} />
        },
        {
            degree: "B.Com (Graduating 2028)",
            institution: "College of Commerce, Arts & Science",
            location: "Currently Pursuing",
            icon: <GraduationCap className="text-blue-400" size={24} />
        }
    ];

    return (
        <section id="education" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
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
                        Education
                    </motion.h2>

                    <div className="max-w-4xl mx-auto space-y-8">
                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                whileHover={{ x: 10 }}
                                className="relative pl-16 md:pl-20"
                            >
                                <div className="absolute left-0 top-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                                    {edu.icon}
                                </div>
                                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 shadow-xl">
                                    <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                                    <p className="text-purple-300 font-semibold mb-1">{edu.institution}</p>
                                    <p className="text-gray-400">{edu.location}</p>
                                </div>
                                {index < education.length - 1 && (
                                    <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/50 to-transparent" />
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
export default EducationSection