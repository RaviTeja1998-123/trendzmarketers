import React from 'react';
import { motion } from 'framer-motion';

const LogoShowcase: React.FC = () => {
    // Array of logo filenames - matching actual files in public/logos folder
    const logos = [
        '1.png', '2.png', '3.png', '4.png', '5.png', '6.png', '7.png',
        '8.png', '9.png', '10.png', '11.png', '12.png', '13.png', '14.png',
        '15.png', '16.png', '17.png', '18.png', '19.png', '20.png', '21.png',
        '22.png', '23.png', '24.png', '25.png', '26.png', '27.png', '28.png',
    ];

    // Duplicate logos for seamless infinite scroll
    const duplicatedLogos = [...logos, ...logos];

    return (
        <section className="py-16 px-4 bg-black overflow-hidden">
            <div className="container mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    className="mb-12 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
                        Logo Glow-<span className="text-[#A3FF00]">Ups</span>
                    </h2>
                    <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
                        Brands we've transformed with memorable visual identities
                    </p>
                </motion.div>

                {/* Infinite Scrolling Logo Carousel */}
                <div className="relative">
                    {/* Gradient Overlays */}
                    <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

                    {/* Scrolling Container */}
                    <div className="flex overflow-hidden">
                        <motion.div
                            className="flex gap-8"
                            animate={{
                                x: [0, -(176 + 32) * logos.length], // 176px card + 32px gap (gap-8)
                            }}
                            transition={{
                                x: {
                                    repeat: Infinity,
                                    repeatType: "loop",
                                    duration: 60, // Smooth 60 second loop for 28 logos
                                    ease: "linear",
                                },
                            }}
                        >
                            {duplicatedLogos.map((logo, index) => (
                                <motion.div
                                    key={index}
                                    className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 flex-shrink-0 w-44 h-44 flex items-center justify-center overflow-hidden border border-gray-800 hover:border-[#A3FF00]/30 transition-all duration-500"
                                    whileHover={{ scale: 1.05, y: -5 }}
                                >
                                    {/* Gradient Glow on Hover */}
                                    <motion.div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                        style={{
                                            background: 'radial-gradient(circle at center, #A3FF0020, transparent 70%)',
                                        }}
                                    />

                                    {/* Logo Image */}
                                    <div className="relative z-10 w-full h-full flex items-center justify-center">
                                        <img
                                            src={`/logos/${logo}`}
                                            alt={`Brand Logo ${(index % logos.length) + 1}`}
                                            loading="lazy"
                                            className="max-w-full max-h-full object-contain filter brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-500"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.style.display = 'none';
                                                const parent = target.parentElement;
                                                if (parent && !parent.querySelector('.placeholder')) {
                                                    const placeholder = document.createElement('div');
                                                    placeholder.className = 'placeholder text-gray-600 text-center text-xs font-medium';
                                                    placeholder.textContent = `Logo ${(index % logos.length) + 1}`;
                                                    parent.appendChild(placeholder);
                                                }
                                            }}
                                        />
                                    </div>

                                    {/* Shine Effect on Hover */}
                                    <motion.div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                                        style={{
                                            background: 'linear-gradient(135deg, transparent, #A3FF0010, transparent)',
                                        }}
                                        initial={{ x: '-100%' }}
                                        whileHover={{ x: '100%' }}
                                        transition={{ duration: 0.8 }}
                                    />

                                    {/* Border Glow */}
                                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                                        <div
                                            className="absolute inset-0 rounded-2xl"
                                            style={{
                                                boxShadow: '0 0 30px #A3FF0030, inset 0 0 30px #A3FF0010',
                                            }}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* Bottom Text */}
                <motion.div
                    className="mt-12 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <p className="text-gray-500 text-sm">
                        Hover over any logo to see it in color
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default LogoShowcase;
