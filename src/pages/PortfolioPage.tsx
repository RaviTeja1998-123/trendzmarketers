import React from 'react';
import { motion } from 'framer-motion';
import Portfolio from '../components/Portfolio';
import LogoShowcase from '../components/LogoShowcase';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PortfolioPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-black">
            {/* Header */}
            <motion.header
                className="fixed top-0 left-0 right-0 z-[9999] bg-black/90 backdrop-blur-md border-b border-gray-800"
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <Header />
            </motion.header>

            {/* Main Content */}
            <main className="pt-20">
                {/* Portfolio Showcase */}
                <Portfolio />

                {/* Logo Showcase Section */}
                <LogoShowcase />

                {/* Partnership Highlight */}
                <motion.section
                    className="py-16 px-4 bg-gradient-to-b from-black to-gray-900"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <div className="container mx-auto">
                        <div className="bg-gradient-to-br from-[#7C3AED]/10 to-transparent border border-[#7C3AED]/30 rounded-2xl p-8">
                            <div className="text-center">
                                <h3 className="text-3xl font-bold text-white mb-4">
                                    Strategic Partnership in Action
                                </h3>
                                <p className="text-gray-300 text-lg max-w-3xl mx-auto">
                                    Our success stories are powered by the perfect blend of Raviteja's creative excellence
                                    and Aditya Varma's strategic networking. From HIVE Spaces to healthcare clients,
                                    we deliver results through collaboration and expertise across diverse industries.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.section>
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default PortfolioPage;
