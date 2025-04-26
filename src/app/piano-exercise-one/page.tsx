"use client"
import React, { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, CheckCircle, Music, BookOpen, Keyboard } from 'lucide-react';

// Directus API URL (replace with your actual Directus URL)
const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL || 'https://velosai.pro'; // Fallback to a default, but it should be in .env

// Helper function to construct the major scale (for feedback)
const constructMajorScale = (root: string): string => {
    const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const scale = [];
    let startIndex = notes.indexOf(root.slice(0, 1).toUpperCase() + root.slice(1)); //handles C# and C

    if (startIndex === -1) {
        return "Invalid root note"; // Error Handling
    }

    const pattern = [0, 2, 2, 1, 2, 2, 2, 1]; // Whole and half steps

    for (let i = 0; i < 8; i++) {
        scale.push(notes[(startIndex + pattern[i]) % notes.length]);
    }
    return scale.join(' - ');
};

// Array of major scales
const majorScales = [
    'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#', 'F', 'Bb', 'Eb', 'Ab',
];

// Map for converting scale names to Directus field names
const scaleToFieldMap: Record<string, string> = {
    'C': 'c_answer',
    'G': 'g_answer',
    'D': 'd_answer',
    'A': 'a_answer',
    'E': 'e_answer',
    'B': 'b_answer',
    'F#': 'fs_answer',
    'C#': 'cs_answer',
    'F': 'f_answer',
    'Bb': 'bb_answer',
    'Eb': 'eb_answer',
    'Ab': 'ab_answer'
};

// Animation variants
const cardVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.2 } },
};

interface FormData {
    Name: string;
    [key: string]: string;
}

const PianoMajorScaleExercise = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState<FormData>({ Name: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const currentScale = majorScales[currentStep - 1];
    const totalSteps = majorScales.length + 1; // Include the name step

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleNext = () => {
        if (currentStep === 0 && !formData.Name.trim()) {
            setErrorMessage('Please enter your name to continue.');
            return;
        }
        setErrorMessage(''); // Clear error message
        // Modified condition: Allow going to the review step
        setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
    };

    const handlePrevious = () => {
        setCurrentStep((prev) => Math.max(prev - 1, 0));
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        setSubmissionStatus('idle');
        setErrorMessage('');

        try {
            // Transform formData to match Directus field names
            const directusData: Record<string, string> = {
                name: formData.Name
            };

            // Map each scale answer to its corresponding Directus field name
            majorScales.forEach(scale => {
                const fieldName = scaleToFieldMap[scale];
                directusData[fieldName] = formData[scale] || '';
            });

            const response = await fetch(`${DIRECTUS_URL}/items/piano_exercise_major_scale`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(directusData),
            });

            if (!response.ok) {
                throw new Error(`Failed to submit data: ${response.status}`);
            }

            setSubmissionStatus('success');
            // Optionally, clear the form after successful submission
            setFormData({ Name: '' });
            setCurrentStep(0); // Go back to the first step
        } catch (error: any) {
            setSubmissionStatus('error');
            setErrorMessage(error.message || 'An error occurred while submitting the data.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Memoized scale display for performance
    const ScaleDisplay = useCallback(({ scale }: { scale: string }) => {
        const scaleNotes = constructMajorScale(scale);
        return (
            <div className="text-xl font-semibold text-center text-blue-400">
                {scaleNotes}
            </div>
        );
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black p-4 md:p-8 flex items-center justify-center">
            <div className="w-full max-w-2xl">
                <AnimatePresence initial={false} mode="wait">
                    {currentStep === 0 && (
                        <motion.div key="name-step" variants={cardVariants} initial="hidden" animate="visible" exit="exit">
                            <Card className="bg-white/5 backdrop-blur-lg border border-white/10 shadow-xl">
                                <CardHeader>
                                    <CardTitle className="text-2xl font-bold text-white flex items-center gap-2">
                                        <Keyboard className="w-6 h-6" />
                                        Welcome to the Piano Major Scale Exercise!
                                    </CardTitle>
                                    <CardDescription className="text-gray-300">
                                        Let&apos;s start with your name.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="mb-4">
                                        <Label htmlFor="Name" className="text-white py-2">
                                            Your Name
                                        </Label>
                                        <Input
                                            id="Name"
                                            type="text"
                                            value={formData.Name}
                                            onChange={(e) => handleInputChange('Name', e.target.value)}
                                            placeholder="Enter your name"
                                            className="bg-black/20 text-white border-purple-500/30 placeholder:text-gray-500"
                                        />
                                    </div>
                                    {errorMessage && (
                                        <p className="text-red-400 text-sm">{errorMessage}</p>
                                    )}
                                </CardContent>
                                <CardFooter>
                                    <Button
                                        onClick={handleNext}
                                        className="bg-purple-500/90 text-white hover:bg-purple-500 w-full"
                                        disabled={!formData.Name.trim()}
                                    >
                                        Next <ArrowRight className="ml-2 w-4 h-4" />
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    )}

                    {currentStep > 0 && currentStep <= majorScales.length && (
                        <motion.div key={`scale-step-${currentStep}`} variants={cardVariants} initial="hidden" animate="visible" exit="exit">
                            <Card className="bg-white/5 backdrop-blur-lg border border-white/10 shadow-xl">
                                <CardHeader>
                                    <CardTitle className="text-2xl font-bold text-white flex items-center gap-2">
                                        <Music className="w-6 h-6" />
                                        Step {currentStep}: {currentScale} Major Scale
                                    </CardTitle>
                                    <CardDescription className="text-gray-300 text-2xl">
                                        Write the notes of the {currentScale} major scale.
                                    </CardDescription>
                                    {/*<ScaleDisplay scale={currentScale} />*/}
                                </CardHeader>
                                <CardContent>
                                    <div className="mb-4">
                                        <Label htmlFor={`answer-${currentScale}`} className="text-white py-2">
                                            Answer (e.g., C - D - E - F - G - A - B - C)
                                        </Label>
                                        <Textarea
                                            id={`answer-${currentScale}`}
                                            value={formData[currentScale] || ''}
                                            onChange={(e) => handleInputChange(currentScale, e.target.value)}
                                            placeholder="Enter the notes of the scale..."
                                            className="bg-black/20 text-white border-purple-500/30 placeholder:text-gray-500 min-h-[4rem]"
                                        />
                                    </div>
                                </CardContent>
                                <CardFooter className="flex justify-between">
                                    <Button
                                        onClick={handlePrevious}
                                        className="bg-gray-500/90 text-white hover:bg-gray-500"
                                    >
                                        <ArrowLeft className="mr-2 w-4 h-4" /> Previous
                                    </Button>
                                    <Button
                                         onClick={handleNext}
                                        className="bg-purple-500/90 text-white hover:bg-purple-500"

                                    >
                                        Next <ArrowRight className="ml-2 w-4 h-4" />
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    )}
                    {currentStep === totalSteps && (
                        <motion.div key="submit-step" variants={cardVariants} initial="hidden" animate="visible" exit="exit" className='py-20'>
                            <Card className="bg-white/5 backdrop-blur-lg border border-white/10 shadow-xl">
                                <CardHeader>
                                    <CardTitle className="text-2xl font-bold text-white flex items-center gap-2">
                                        <BookOpen className="w-6 h-6" />
                                         Review and Submit
                                    </CardTitle>
                                    <CardDescription className="text-gray-300">
                                        Please review your answers before submitting.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <p className="text-white">
                                            <span className="font-semibold">Name:</span> {formData.Name}
                                        </p>
                                        {majorScales.map((scale) => (
                                            <div key={scale}>
                                                <p className="text-white">
                                                    <span className="font-semibold">{scale} Major:</span>{' '}
                                                    {formData[scale] || <span className="text-gray-500 italic">Not answered</span>}
                                                </p>
                                                {/*
                                                <p className="text-gray-400 text-sm ml-4">
                                                    Correct Answer: {constructMajorScale(scale)}
                                                </p>*/}
                                            </div>
                                        ))}
                                    </div>
                                    {errorMessage && (
                                        <p className="text-red-400 text-sm">{errorMessage}</p>
                                    )}
                                </CardContent>
                                <CardFooter className="flex justify-between">
                                    <Button
                                        onClick={handlePrevious}
                                        className="bg-gray-500/90 text-white hover:bg-gray-500"
                                    >
                                        <ArrowLeft className="mr-2 w-4 h-4" /> Previous
                                    </Button>
                                    <Button
                                        onClick={handleSubmit}
                                        className="bg-green-500/90 text-white hover:bg-green-500 flex items-center gap-2"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            <>Submitting...</>
                                        ) : (
                                            <>
                                                Submit <CheckCircle className="ml-2 w-4 h-4" />
                                            </>
                                        )}
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>

                {submissionStatus === 'success' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 text-center bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-lg"
                    >
                        <CheckCircle className="w-10 h-10 mx-auto mb-2 text-green-400" />
                        <p className="text-lg font-semibold">
                            Successfully submitted your answers!
                        </p>
                    </motion.div>
                )}

                {submissionStatus === 'error' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 text-center bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg"
                    >
                        <p className="text-lg font-semibold">
                            Error: {errorMessage}
                        </p>
                        <p className="text-gray-400 text-sm">
                            Please try again. If the problem persists, contact support.
                        </p>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default PianoMajorScaleExercise;