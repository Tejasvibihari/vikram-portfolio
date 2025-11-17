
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
// Footer
const Footer = () => {
    const socials = [
        { name: "Instagram", icon: <Instagram size={20} />, url: "#" },
        { name: "Facebook", icon: <Facebook size={20} />, url: "#" },
        { name: "Twitter", icon: <Twitter size={20} />, url: "#" },
        { name: "LinkedIn", icon: <Linkedin size={20} />, url: "#" }
    ];

    return (
        <footer className="bg-slate-950 py-12 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center gap-6">
                    <div className="flex gap-6">
                        {socials.map((social, index) => (
                            <motion.a
                                key={index}
                                href={social.url}
                                whileHover={{ scale: 1.2, y: -3 }}
                                className="text-gray-400 hover:text-purple-400 transition"
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </div>
                    <p className="text-gray-400 text-center">
                        © {new Date().getFullYear()} Vikram Raj. All rights reserved.
                    </p>
                    <p className="text-gray-500 text-sm text-center">
                        Founder & CEO, Majesta Beverages Pvt. Ltd
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;