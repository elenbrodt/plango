"use client";

import { useState } from "react";
import { Intro } from "./intro";
import { StepOne } from "./step-one";
import { StepTwo } from "./stepTwo";
import { Report } from "./report";

export const MainContent = () => {
  const [step, setStep] = useState(1);

  const handleNextStep = () => {
    setStep(step + 1);
  };

  const handlePreviousStep = () => {
    setStep(step - 1);
  };

  if (step === 1) {
    return <Intro handleNextStep={handleNextStep} />;
  }
  if (step === 2) {
    return (
      <StepOne
        handleNextStep={handleNextStep}
        handlePreviousStep={handlePreviousStep}
      />
    );
  }
  if (step === 3) {
    return (
      <StepTwo
        handleNextStep={handleNextStep}
        handlePreviousStep={handlePreviousStep}
      />
    );
  }
  if (step === 4) {
    return <Report />;
  }
};
