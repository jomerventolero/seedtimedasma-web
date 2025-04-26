"use client"
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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

// Array of major scales
const majorScales = [
    'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#', 'F', 'Bb', 'Eb', 'Ab',
];

// Map for converting scale names to Directus field names
const scaleToFieldMap = {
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

// Number of notes in a major scale (including the octave)
const NOTES_IN_SCALE = 8;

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
    const [scaleInputs, setScaleInputs] = useState<{ [scale: string]: string[] }>({});
    
    // Create a ref array for each scale's inputs
    const inputRefs = useRef<{ [scale: string]: HTMLInputElement[] }>({});

    const currentScale = majorScales[currentStep - 1];
    const totalSteps = majorScales.length + 1; // Include the name step

    // Initialize input refs and scale inputs
    useEffect(() => {
        majorScales.forEach(scale => {
            if (!inputRefs.current[scale]) {
                inputRefs.current[scale] = Array(NOTES_IN_SCALE).fill(null);
            }
            
            if (!scaleInputs[scale]) {
                // Initialize with empty strings
                setScaleInputs(prev => ({
                    ...prev,
                    [scale]: Array(NOTES_IN_SCALE).fill('')
                }));
            }
        });
    }, [scaleInputs]);

    // Convert OTP-style inputs to comma-separated string
    useEffect(() => {
        Object.keys(scaleInputs).forEach(scale => {
            const scaleNotesArray = scaleInputs[scale] || Array(NOTES_IN_SCALE).fill('');
            const scaleNotesString = scaleNotesArray.filter(note => note).join(',');
            
            setFormData(prev => ({
                ...prev,
                [scale]: scaleNotesString
            }));
        });
    }, [scaleInputs]);

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleScaleInputChange = (scale: string, index: number, value: string) => {
        // Only allow valid music notes (C, D, E, F, G, A, B, plus # and b)
        // Convert to uppercase and limit to 2 characters
        const validatedValue = value.toUpperCase().slice(0, 2);
        
        setScaleInputs(prev => {
            const newInputs = [...(prev[scale] || Array(NOTES_IN_SCALE).fill(''))];
            newInputs[index] = validatedValue;
            return { ...prev, [scale]: newInputs };
        });
        
        // Auto-focus next input if there is a value and it's not the last input
        if (value && index < NOTES_IN_SCALE - 1) {
            setTimeout(() => {
                inputRefs.current[scale][index + 1]?.focus();
            }, 10);
        }
    };

    const handleKeyDown = (scale: string, index: number, e: React.KeyboardEvent) => {
        // Move to previous input on backspace if current input is empty
        if (e.key === 'Backspace' && !scaleInputs[scale][index] && index > 0) {
            inputRefs.current[scale][index - 1]?.focus();
        }
        
        // Move to next input on right arrow if there is text
        if (e.key === 'ArrowRight' && index < NOTES_IN_SCALE - 1) {
            inputRefs.current[scale][index + 1]?.focus();
        }
        
        // Move to previous input on left arrow
        if (e.key === 'ArrowLeft' && index > 0) {
            inputRefs.current[scale][index - 1]?.focus();
        }
    };

    const handleNext = () => {
        if (currentStep === 0 && !formData.Name.trim()) {
            setErrorMessage('Please enter your name to continue.');
            return;
        }
        setErrorMessage(''); // Clear error message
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
            const directusData: { [key: string]: string } = {
                name: formData.Name
            };

            // Map each scale answer to its corresponding Directus field name
            majorScales.forEach(scale => {
                const fieldName = scaleToFieldMap[scale as keyof typeof scaleToFieldMap];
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
            setScaleInputs({});
            setCurrentStep(0); // Go back to the first step
        } catch (error) {
            setSubmissionStatus('error');
            if (error instanceof Error) {
                setErrorMessage(error.message);
            } else {
                setErrorMessage('An error occurred while submitting the data.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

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
                                </CardHeader>
                                <CardContent>
                                    <div className="mb-4">
                                        <Label htmlFor={`answer-${currentScale}`} className="text-white py-2 block mb-2">
                                            Enter each note of the scale:
                                        </Label>
                                        <div className="flex flex-wrap gap-2 items-center">
                                            {Array.from({ length: NOTES_IN_SCALE }).map((_, index) => (
                                                <React.Fragment key={`${currentScale}-${index}`}>
                                                    <Input
                                                        ref={el => {
                                                            if (el && !inputRefs.current[currentScale]) {
                                                                inputRefs.current[currentScale] = [];
                                                            }
                                                            if (el) {
                                                                inputRefs.current[currentScale][index] = el;
                                                            }
                                                        }}
                                                        value={scaleInputs[currentScale]?.[index] || ''}
                                                        onChange={(e) => handleScaleInputChange(currentScale, index, e.target.value)}
                                                        onKeyDown={(e) => handleKeyDown(currentScale, index, e)}
                                                        className="bg-black/20 text-white border-purple-500/30 w-12 h-12 text-center font-bold text-lg"
                                                        maxLength={2}
                                                        placeholder={JSON.stringify(index + 1)}
                                                    />
                                                    {index < NOTES_IN_SCALE - 1 && (
                                                        <span className="text-white font-bold">→</span>
                                                    )}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                        <p className="text-gray-400 mt-3 text-sm">
                                            Example format: C, D, E, F, G, A, B, C (Use # for sharps and b for flats)<br/>
                                            You can go back to the fields to edit and add # (sharps) or b (flats)
                                        </p>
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
                        <motion.div key="submit-step" variants={cardVariants} initial="hidden" animate="visible" exit="exit" className="py-20">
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