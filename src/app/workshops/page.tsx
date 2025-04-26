"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { Guitar, KeyboardMusic, Drum } from 'lucide-react';
import { cn } from "@/lib/utils"

const WorkshopPage = () => {
    // Orange color palette (adjust as needed)
    const orange = {
        50: '#FFF3E0',
        100: '#FFE0B2',
        200: '#FFCC80',
        300: '#FFB74D',
        400: '#FFA726',
        500: '#FF9800', // Main orange
        600: '#FB8C00',
        700: '#F57C00',
        800: '#EF6C00',
        900: '#E65100',
    };

    // Reusable component for workshop sections
    const WorkshopSection = ({
        title,
        description,
        imageUrl,
        isImageLeft,
        icon, // Added icon prop
    }: {
        title: string;
        description: string;
        imageUrl: string;
        isImageLeft: boolean;
        icon: React.ReactNode; // Define the type of icon prop
    }) => (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            viewport={{ once: true }} // Only animate once
            className="flex flex-col md:flex-row items-center justify-center gap-8 py-12"
        >
            {isImageLeft ? (
                <>
                    <div className="md:w-1/2">
                        <img
                            src={imageUrl}
                            alt={title}
                            className="rounded-lg shadow-lg w-full max-h-[300px] object-cover"
                        />
                    </div>
                    <div className="md:w-1/2 text-gray-200">
                        <h2 className={cn(
                            "text-3xl font-bold mb-4 flex items-center gap-3",
                            "text-transparent bg-clip-text",
                            "bg-gradient-to-r from-orange-400 to-orange-600"
                        )}>
                            {icon}
                            {title}
                        </h2>
                        <p className="leading-relaxed">
                            {description}
                        </p>
                    </div>
                </>
            ) : (
                <>
                    <div className="md:w-1/2 text-gray-200">
                         <h2 className={cn(
                            "text-3xl font-bold mb-4 flex items-center gap-3",
                            "text-transparent bg-clip-text",
                            "bg-gradient-to-r from-orange-400 to-orange-600"
                        )}>
                            {icon}
                            {title}
                        </h2>
                        <p className="leading-relaxed">
                            {description}
                        </p>
                    </div>
                    <div className="md:w-1/2">
                        <img
                            src={imageUrl}
                            alt={title}
                            className="rounded-lg shadow-lg w-full max-h-[300px] object-cover"
                        />
                    </div>
                </>
            )}
        </motion.div>
    );

    return (
        <div className="bg-gray-900 min-h-screen p-8 py-20">
            <div className="container mx-auto">
                <h1 className={cn(
                    "text-5xl font-bold text-center mb-12",
                    "text-transparent bg-clip-text",
                    "bg-gradient-to-r from-orange-400 to-orange-600"
                )}>
                    Music Workshops
                </h1>

                <WorkshopSection
                    title="Guitar Lessons"
                    description="Play to glorify, not just perform.
                                In our Guitar Workshop, you'll learn not only the basics of chords, strumming, and rhythm, but how to play with a heart for worship. Whether you're just starting out or already experienced, we'll teach you techniques for playing during live services — from leading songs with acoustic guitar to supporting the band with tasteful electric guitar parts. Grow your skills to help lead people into the presence of God through music."
                    imageUrl="/images/guitar.jpg"
                    isImageLeft={true}
                    icon={<Guitar className="w-8 h-8" />}
                />

                <WorkshopSection
                    title="Piano Lessons"
                    description="The piano is a powerful tool for worship leading, prayer time, and personal devotion. Our Piano Workshop will help you build the skills to play smoothly for church services — from understanding simple chord progressions for contemporary worship to accompanying hymns. We'll focus on playing sensitively for worship settings, following the flow of the Holy Spirit, and using music as a vessel for ministry."
                    imageUrl="/images/piano.jpg"
                    isImageLeft={false}
                    icon={<KeyboardMusic className="w-8 h-8" />}
                />

                <WorkshopSection
                    title="Bass Lessons"
                    description="Bass guitar holds the foundation of the worship band, carrying rhythm and depth that people don't just hear — they feel. In this Bass Workshop, you'll learn how to lock in with the drummer, play worship basslines that are simple but powerful, and keep the groove steady to support the rest of the team. Learn how a strong bass can make a difference in leading the congregation into deeper worship."
                    imageUrl="/images/bass.jpeg"
                    isImageLeft={true}
                    icon={<Guitar className="w-8 h-8" />}
                />

                <WorkshopSection
                    title="Drum Lessons"
                    description="Drums drive the energy of worship and create an atmosphere where people can freely express praise. Our Drum Workshop teaches not just rhythm and technique, but how to drum for the glory of God. You’ll learn how to play dynamically, follow worship leaders, and use drums to lead people from lively praise to intimate worship moments — all while keeping the heart of a servant musician."
                    imageUrl="/images/drum.webp"
                    isImageLeft={false}
                    icon={<Drum className="w-8 h-8" />}
                />
            </div>
        </div>
    );
};

export default WorkshopPage;
