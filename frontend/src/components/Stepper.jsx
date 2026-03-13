import React, { useState, Children, useRef, useLayoutEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react' // eslint-disable-line no-unused-vars

export default function Stepper({
  children,
  initialStep = 1,
  onStepChange = () => {},
  onFinalStepCompleted = () => {},
  stepCircleContainerClassName = '',
  stepContainerClassName = '',
  contentClassName = '',
  footerClassName = '',
  backButtonProps = {},
  nextButtonProps = {},
  backButtonText = 'Back',
  nextButtonText = 'Continue',
  disableStepIndicators = false,
  renderStepIndicator,
  ...rest
}) {
  const [currentStep, setCurrentStep] = useState(initialStep)
  const [direction, setDirection] = useState(0)
  const stepsArray = Children.toArray(children)
  const totalSteps = stepsArray.length
  const isCompleted = currentStep > totalSteps
  const isLastStep = currentStep === totalSteps

  const updateStep = (newStep) => {
    setCurrentStep(newStep)
    if (newStep > totalSteps) onFinalStepCompleted()
    else onStepChange(newStep)
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setDirection(-1)
      updateStep(currentStep - 1)
    }
  }

  const handleNext = () => {
    if (!isLastStep) {
      setDirection(1)
      updateStep(currentStep + 1)
    }
  }

  const handleComplete = () => {
    setDirection(1)
    updateStep(totalSteps + 1)
  }

  const progressPct = isCompleted ? 100 : ((currentStep - 1) / Math.max(totalSteps - 1, 1)) * 100

  return (
    <div className="flex w-full flex-col" {...rest}>
      {/* Single unified card */}
      <div
        className="overflow-hidden rounded-2xl"
        style={{ backgroundColor: '#FFFFFF', border: '1px solid #D0DFF0', boxShadow: '0 4px 24px rgba(30,58,95,0.08)' }}
      >
        {/* Thin animated progress bar at top */}
        <div className="h-1 w-full" style={{ backgroundColor: '#EAF2FB' }}>
          <motion.div
            className="h-1 rounded-r-full"
            style={{ backgroundColor: '#1E3A5F' }}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          />
        </div>

        {/* Step indicators */}
        <div className={`flex w-full items-center px-4 py-3 ${stepCircleContainerClassName}`}>
          <div className={`flex w-full items-center ${stepContainerClassName}`}>
            {stepsArray.map((_, index) => {
              const stepNumber = index + 1
              const isNotLastStep = index < totalSteps - 1
              return (
                <React.Fragment key={stepNumber}>
                  {renderStepIndicator ? (
                    renderStepIndicator({
                      step: stepNumber,
                      currentStep,
                      onStepClick: (clicked) => {
                        setDirection(clicked > currentStep ? 1 : -1)
                        updateStep(clicked)
                      },
                    })
                  ) : (
                    <StepIndicator
                      step={stepNumber}
                      disableStepIndicators={disableStepIndicators}
                      currentStep={currentStep}
                      onClickStep={(clicked) => {
                        setDirection(clicked > currentStep ? 1 : -1)
                        updateStep(clicked)
                      }}
                    />
                  )}
                  {isNotLastStep && <StepConnector isComplete={currentStep > stepNumber} />}
                </React.Fragment>
              )
            })}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', backgroundColor: '#EAF2FB' }} />

        {/* Carousel content */}
        <StepContentWrapper
          isCompleted={isCompleted}
          currentStep={currentStep}
          direction={direction}
          className={contentClassName}
        >
          {stepsArray[currentStep - 1]}
        </StepContentWrapper>

        {!isCompleted && (
          <div
            className={`flex items-center justify-between border-t px-5 py-3 ${footerClassName}`}
            style={{ borderColor: '#EAF2FB' }}
          >
            <button
              type="button"
              onClick={handleBack}
              className="rounded-full px-5 py-2 text-sm font-semibold transition active:scale-95"
              style={
                currentStep === 1
                  ? { color: '#C5D8EA', cursor: 'not-allowed' }
                  : { color: '#1E3A5F', backgroundColor: '#F0F6FF', border: '1px solid #D0DFF0' }
              }
              disabled={currentStep === 1}
              {...backButtonProps}
            >
              {backButtonText}
            </button>

            <span className="text-xs font-semibold" style={{ color: '#7BAFD4' }}>
              {currentStep} / {totalSteps}
            </span>

            <button
              type="button"
              onClick={isLastStep ? handleComplete : handleNext}
              className="rounded-full px-6 py-2 text-sm font-extrabold text-white transition hover:opacity-90 active:scale-95"
              style={{ backgroundColor: '#1E3A5F', boxShadow: '0 4px 14px rgba(30,58,95,0.25)' }}
              {...nextButtonProps}
            >
              {isLastStep ? 'Finish' : nextButtonText}
            </button>
          </div>
        )}

        {isCompleted && (
          <div className="flex flex-col items-center gap-3 px-5 py-8">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="flex h-16 w-16 items-center justify-center rounded-full"
              style={{ backgroundColor: '#EAF4FF', border: '2px solid #D0DFF0' }}
            >
              <svg className="h-8 w-8" fill="none" stroke="#1E3A5F" strokeWidth={2.5} viewBox="0 0 24 24">
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
                  strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>
            <p className="text-base font-bold" style={{ color: '#0F1F35' }}>All sections complete!</p>
            <p className="text-sm text-center" style={{ color: '#4A7FA5' }}>
              Your resume is ready. Use the preview on the right to download it.
            </p>
            <button
              type="button"
              onClick={() => { setDirection(-1); updateStep(1) }}
              className="mt-2 rounded-full px-5 py-2 text-sm font-semibold transition hover:opacity-80 active:scale-95"
              style={{ backgroundColor: '#F0F6FF', color: '#1E3A5F', border: '1px solid #D0DFF0' }}
            >
              Edit from beginning
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function StepContentWrapper({ isCompleted, currentStep, direction, children, className }) {
  const [parentHeight, setParentHeight] = useState(0)

  return (
    <motion.div
      style={{ position: 'relative', overflow: 'hidden' }}
      animate={{ height: isCompleted ? 0 : parentHeight }}
      transition={{ type: 'spring', stiffness: 140, damping: 22 }}
      className={className}
    >
      <AnimatePresence initial={false} mode="popLayout" custom={direction}>
        {!isCompleted && (
          <SlideTransition key={currentStep} direction={direction} onHeightReady={(h) => setParentHeight(h)}>
            {children}
          </SlideTransition>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function SlideTransition({ children, direction, onHeightReady }) {
  const containerRef = useRef(null)

  useLayoutEffect(() => {
    if (containerRef.current) onHeightReady(containerRef.current.offsetHeight)
  }, [children, onHeightReady])

  return (
    <motion.div
      ref={containerRef}
      custom={direction}
      variants={stepVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      style={{ position: 'absolute', left: 0, right: 0, top: 0 }}
    >
      {children}
    </motion.div>
  )
}

// dir >= 0 (forward): new step enters from right, old step exits left
// dir <  0 (backward): new step enters from left, old step exits right
const stepVariants = {
  enter: (dir) => ({ x: dir >= 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: '0%', opacity: 1 },
  exit: (dir) => ({ x: dir >= 0 ? '-60%' : '60%', opacity: 0 }),
}

// eslint-disable-next-line no-unused-vars
export function Step({ children, label }) {
  return <div className="px-5 pt-5 pb-4">{children}</div>
}

function StepIndicator({ step, currentStep, onClickStep, disableStepIndicators }) {
  const status = currentStep === step ? 'active' : currentStep < step ? 'inactive' : 'complete'

  return (
    <motion.div
      onClick={() => { if (step !== currentStep && !disableStepIndicators) onClickStep(step) }}
      className="relative cursor-pointer outline-none"
      animate={status}
      initial={false}
    >
      <motion.div
        variants={{
          inactive: { scale: 1, backgroundColor: '#EAF2FB', color: '#7BAFD4' },
          active:   { scale: 1.1, backgroundColor: '#1E3A5F', color: '#FFFFFF' },
          complete: { scale: 1, backgroundColor: '#4A7FA5', color: '#FFFFFF' },
        }}
        transition={{ duration: 0.25 }}
        className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold"
      >
        {status === 'complete' ? (
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.05, duration: 0.3, ease: 'easeOut' }}
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        ) : (
          <span>{step}</span>
        )}
      </motion.div>
    </motion.div>
  )
}

function StepConnector({ isComplete }) {
  return (
    <div
      className="relative mx-1.5 h-0.5 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: '#D0DFF0' }}>
      <motion.div
        className="absolute left-0 top-0 h-full rounded-full"
        style={{ backgroundColor: '#4A7FA5' }}
        initial={false}
        animate={{ width: isComplete ? '100%' : '0%' }}
        transition={{ duration: 0.4 }}
      />
    </div>
  )
}
