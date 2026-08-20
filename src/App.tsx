import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingHearts } from './components/FloatingHearts';
import { Home } from './components/Home';
import { ProgressIndicator } from './components/ProgressIndicator';
import { MoodSelector } from './components/MoodSelector';
import { DateTypeSelector } from './components/DateTypeSelector';
import { DatePicker } from './components/DatePicker';
import { TimePicker } from './components/TimePicker';
import { PlaceSelector } from './components/PlaceSelector';
import { SurpriseGenerator } from './components/SurpriseGenerator';
import { CustomIdeaInput } from './components/CustomIdeaInput';
import { NoteInput } from './components/NoteInput';
import { ReviewCard } from './components/ReviewCard';
import { EnvelopeAnimation } from './components/EnvelopeAnimation';
import { SuccessScreen } from './components/SuccessScreen';
import type { DatePlanState, MoodId, DateTypeId, Place } from './types';

const STORAGE_KEY = 'romantic_date_planner_draft_v1';

export const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0); // 0: Home, 1: Mood, 2: DateType, 3: Date, 4: Time, 5: Place, 6: Note, 7: Review, 8: Envelope, 9: Success
  const [showSurpriseModal, setShowSurpriseModal] = useState<boolean>(false);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const initialPlanState: DatePlanState = {
    mood: null,
    dateType: null,
    selectedDate: null,
    selectedTimePeriod: null,
    selectedTimeSlot: null,
    selectedPlace: null,
    customPlace: '',
    customIdea: '',
    optionalMessage: '',
  };

  const [planState, setPlanState] = useState<DatePlanState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load saved date plan draft', e);
    }
    return initialPlanState;
  });

  // Save to local storage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(planState));
    } catch (e) {
      console.error('Failed to persist date plan draft', e);
    }
  }, [planState]);

  const handleSelectMood = (mood: MoodId) => {
    setPlanState((prev) => ({ ...prev, mood }));
    setCurrentStep(2);
  };

  const handleSelectDateType = (dateType: DateTypeId) => {
    if (dateType === 'surprise') {
      setShowSurpriseModal(true);
      return;
    }
    setPlanState((prev) => ({ ...prev, dateType }));
    if (dateType === 'custom_idea') {
      setCurrentStep(2.5); // Custom idea text step
    } else {
      setCurrentStep(3);
    }
  };

  const handleSelectDate = (dateStr: string) => {
    setPlanState((prev) => ({ ...prev, selectedDate: dateStr }));
    setCurrentStep(4);
  };

  const handleSelectTimeSlot = (slot: string) => {
    setPlanState((prev) => ({ ...prev, selectedTimeSlot: slot }));
    setCurrentStep(5);
  };

  const handleSelectPlace = (place: Place) => {
    setPlanState((prev) => ({ ...prev, selectedPlace: place, customPlace: '' }));
    setCurrentStep(6);
  };

  const handleSetCustomPlace = (customPlaceName: string) => {
    setPlanState((prev) => ({ ...prev, selectedPlace: null, customPlace: customPlaceName }));
    setCurrentStep(6);
  };

  const handleAcceptSurprisePlan = (surpriseData: Partial<DatePlanState>) => {
    setPlanState((prev) => ({
      ...prev,
      ...surpriseData,
    }));
    setShowSurpriseModal(false);
    setCurrentStep(7); // Jump straight to review card
  };

  const handleSendDateRequest = async () => {
    setIsSending(true);
    setSendError(null);

    const payload = {
      mood: planState.mood,
      dateType: planState.dateType,
      dateTitle: planState.dateType === 'custom_idea' ? 'Custom Idea Date' : planState.dateType,
      selectedDate: planState.selectedDate,
      timeSlot: planState.selectedTimeSlot,
      placeName: planState.selectedPlace?.name || planState.customPlace || 'Surprise Location',
      placeArea: planState.selectedPlace?.area || 'Bhubaneswar',
      placeAddress: planState.selectedPlace?.address || '',
      mapsUrl: planState.selectedPlace?.mapsUrl || '',
      customIdea: planState.customIdea,
      optionalMessage: planState.optionalMessage,
    };

    try {
      const res = await fetch('/api/send-date-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setIsSending(false);

      if (data.success) {
        // Trigger envelope animation
        setCurrentStep(8);
      } else {
        setSendError(data.error || 'Failed to dispatch love letter.');
        setCurrentStep(9);
      }
    } catch (err: any) {
      console.error('Network / API error:', err);
      setIsSending(false);
      setSendError(err.message || 'The love letter got lost on its way. Please check connection and try again!');
      setCurrentStep(9);
    }
  };

  const getStepTitle = (step: number): string => {
    switch (Math.floor(step)) {
      case 1:
        return 'First things first…';
      case 2:
        return 'Okaaay 👀';
      case 3:
        return 'When are we doing this?';
      case 4:
        return 'What time feels right?';
      case 5:
        return 'Where are we disappearing to?';
      case 6:
        return 'Anything you wanna tell me? 💌';
      case 7:
        return 'Okay… here’s the plan 💕';
      default:
        return 'Our Date Planner';
    }
  };

  const resetAllState = () => {
    setPlanState(initialPlanState);
    localStorage.removeItem(STORAGE_KEY);
    setCurrentStep(0);
    setSendError(null);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F2] text-[#49363C] relative overflow-x-hidden flex flex-col justify-between">
      {/* Background Floating Heart Particles */}
      <FloatingHearts />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-lg mx-auto flex-1 flex flex-col py-2">
        {/* Progress Header (Shown during steps 1 to 7) */}
        {currentStep >= 1 && currentStep <= 7 && !showSurpriseModal && (
          <ProgressIndicator
            currentStep={Math.min(Math.floor(currentStep), 7)}
            totalSteps={7}
            title={getStepTitle(currentStep)}
            onBack={() => {
              if (currentStep === 1) setCurrentStep(0);
              else if (currentStep === 2.5) setCurrentStep(2);
              else setCurrentStep((prev) => Math.floor(prev) - 1);
            }}
          />
        )}

        {/* Step Views */}
        <AnimatePresence mode="wait">
          {/* Step 0: Home Screen */}
          {currentStep === 0 && !showSurpriseModal && (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <Home
                onStartPlan={() => setCurrentStep(1)}
                onSurpriseMe={() => setShowSurpriseModal(true)}
              />
            </motion.div>
          )}

          {/* Step 1: Mood Selector */}
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <MoodSelector
                selectedMood={planState.mood}
                onSelectMood={handleSelectMood}
              />
            </motion.div>
          )}

          {/* Step 2: Date Type Selector */}
          {currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <DateTypeSelector
                selectedDateType={planState.dateType}
                onSelectDateType={handleSelectDateType}
              />
            </motion.div>
          )}

          {/* Step 2.5: Custom Idea Input */}
          {currentStep === 2.5 && (
            <motion.div
              key="step-2.5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CustomIdeaInput
                customIdea={planState.customIdea}
                onChangeIdea={(idea) => setPlanState((prev) => ({ ...prev, customIdea: idea }))}
                onNext={() => setCurrentStep(3)}
              />
            </motion.div>
          )}

          {/* Step 3: Date Picker */}
          {currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <DatePicker
                selectedDate={planState.selectedDate}
                onSelectDate={handleSelectDate}
              />
            </motion.div>
          )}

          {/* Step 4: Time Picker */}
          {currentStep === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <TimePicker
                selectedPeriod={planState.selectedTimePeriod}
                selectedTimeSlot={planState.selectedTimeSlot}
                onSelectPeriod={(p) => setPlanState((prev) => ({ ...prev, selectedTimePeriod: p }))}
                onSelectTimeSlot={handleSelectTimeSlot}
              />
            </motion.div>
          )}

          {/* Step 5: Place Selector */}
          {currentStep === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <PlaceSelector
                mood={planState.mood}
                dateType={planState.dateType}
                selectedPlace={planState.selectedPlace}
                customPlace={planState.customPlace}
                onSelectPlace={handleSelectPlace}
                onSetCustomPlace={handleSetCustomPlace}
              />
            </motion.div>
          )}

          {/* Step 6: Optional Note Input */}
          {currentStep === 6 && (
            <motion.div
              key="step-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <NoteInput
                optionalMessage={planState.optionalMessage}
                onChangeMessage={(msg) => setPlanState((prev) => ({ ...prev, optionalMessage: msg }))}
                onNext={() => setCurrentStep(7)}
              />
            </motion.div>
          )}

          {/* Step 7: Review Invitation Card */}
          {currentStep === 7 && (
            <motion.div
              key="step-7"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <ReviewCard
                planState={planState}
                onEditStep={(step) => setCurrentStep(step)}
                onSubmitDateRequest={handleSendDateRequest}
                isSending={isSending}
              />
            </motion.div>
          )}

          {/* Step 8: Envelope Submission Animation */}
          {currentStep === 8 && (
            <EnvelopeAnimation
              onAnimationComplete={() => setCurrentStep(9)}
            />
          )}

          {/* Step 9: Success Screen */}
          {currentStep === 9 && (
            <motion.div
              key="step-9"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <SuccessScreen
                isError={Boolean(sendError)}
                errorMessage={sendError || undefined}
                onRetry={handleSendDateRequest}
                onPlanAnother={resetAllState}
                onBackHome={resetAllState}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Surprise Me Generator Modal */}
        <AnimatePresence>
          {showSurpriseModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#FFF8F2]/95 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
            >
              <SurpriseGenerator
                onAcceptSurprise={handleAcceptSurprisePlan}
                onBackToNormal={() => setShowSurpriseModal(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;
