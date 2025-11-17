import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone, MapPin, Download, Github, Linkedin, Twitter, Instagram, Facebook, Menu, X, Award, Briefcase, GraduationCap, Target } from 'lucide-react';


// Animation variants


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
// Social Media Section
const SocialSection = () => {
    const socials = [
        { name: "Instagram", icon: <Instagram size={28} />, url: "https://www.instagram.com/imvikramrajyadav", color: "from-pink-500 to-purple-500" },
        { name: "Facebook", icon: <Facebook size={28} />, url: "https://www.facebook.com/share/1HAgWFcxqd/", color: "from-blue-600 to-blue-400" },
        { name: "Twitter", icon: <Twitter size={28} />, url: "https://x.com/vikramrajyadav?t=uXnSoNiwhVO9JhQgHpJyjg&s=09", color: "from-sky-500 to-blue-500" },
        { name: "LinkedIn", icon: <Linkedin size={28} />, url: "https://www.linkedin.com/in/vikramrajyadav?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", color: "from-blue-700 to-blue-500" },
        { name: "Snapchat", icon: <Award size={28} />, url: "https://www.snapchat.com/add/imvikramraj?share_id=MRY8XaO17tI&locale=en-US", color: "from-yellow-400 to-yellow-300" }
    ];

    return (
        <section className="py-16 bg-slate-900">
            <div className="container mx-auto px-6">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="flex flex-wrap justify-center gap-6"
                >
                    {socials.map((social, index) => (
                        <motion.a
                            key={index}
                            href={social.url}
                            variants={scaleIn}
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            whileTap={{ scale: 0.9 }}
                            className={`w-16 h-16 bg-gradient-to-br ${social.color} rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-2xl transition-shadow`}
                        >
                            {social.icon}
                        </motion.a>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
export default SocialSection;