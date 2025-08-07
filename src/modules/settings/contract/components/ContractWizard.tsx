'use client';

import { createRef, useRef, useState } from 'react';

import { useRouter } from 'next/navigation';

import { Stepper } from '@/components';
import ContractConditionsForm from '@/modules/settings/contract/components/ContractConditionsForm';
import ContractGeneralInformationForm, {
  ContractFormHandle,
} from '@/modules/settings/contract/components/ContractGeneralInformationForm';
import ContractWorkingTimeModelForm from '@/modules/settings/contract/components/ContractWorkingTimeModelForm';

type ContractFormData = {
  general: Record<string, unknown>;
  information: Record<string, unknown>;
  workingTime: Record<string, unknown>;
};

const ContractWizard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [stepHasErrors, setStepHasErrors] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<ContractFormData>({
    general: {},
    information: {},
    workingTime: {},
  });

  const router = useRouter();

  const formRefs = useRef([
    createRef<ContractFormHandle>(),
    createRef<ContractFormHandle>(),
    createRef<ContractFormHandle>(),
  ]);

  const isLastStep = currentStep === formRefs.current.length - 1;

  const handleFieldChange = (hasErrors: boolean) => {
    setStepHasErrors(hasErrors);
  };

  const handleValueChange =
    (stepKey: keyof ContractFormData) => (values: Record<string, unknown>) => {
      setFormData((prev) => ({ ...prev, [stepKey]: values }));
    };

  const handleStepChange = async (step: number) => {
    if (step <= currentStep) {
      const targetForm = formRefs.current[step]?.current;
      setStepHasErrors(targetForm?.hasErrors?.() ?? true);
      setCurrentStep(step);
      return;
    }

    try {
      await formRefs.current[currentStep]?.current?.submit?.();
      setCurrentStep(step);
    } catch (err) {
      console.warn('Validation failed:', (err as Error).message);
    }
  };

  const handleNext = async () => {
    setIsSubmitting(true);

    try {
      await formRefs.current[currentStep]?.current?.submit?.();
    } catch (err) {
      console.warn('Validation failed:', (err as Error).message);
      setIsSubmitting(false);
      return;
    }

    if (isLastStep) {
      await handleFinish();
    } else {
      setCurrentStep((prev) => prev + 1);
      const nextForm = formRefs.current[currentStep + 1]?.current;
      setStepHasErrors(nextForm?.hasErrors?.() ?? true);
    }

    setIsSubmitting(false);
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      const prevForm = formRefs.current[currentStep - 1]?.current;
      setStepHasErrors(prevForm?.hasErrors?.() ?? true);
    }
  };

  const handleFinish = async () => {
    // Add final submission logic here
    console.log('[Wizard] Final form data:', formData);
    router.push('/settings/contracts');
  };

  const steps = [
    {
      title: 'Allgemeine Informationen',
      component: (
        <ContractGeneralInformationForm
          ref={formRefs.current[0]}
          showSaveButton={false}
          isNewContract
          initialValues={formData.general}
          onFieldChange={handleFieldChange}
          onValueChange={handleValueChange('general')}
        />
      ),
    },
    {
      title: 'Vertragliche Informationen',
      component: (
        <ContractConditionsForm
          ref={formRefs.current[1]}
          showSaveButton={false}
          isNewContract
          initialValues={formData.information}
          onFieldChange={handleFieldChange}
          onValueChange={handleValueChange('information')}
        />
      ),
    },
    {
      title: 'Arbeitsstunden',
      component: (
        <ContractWorkingTimeModelForm
          ref={formRefs.current[2]}
          showSaveButton={false}
          isNewContract
          initialValues={formData.workingTime}
          onFieldChange={handleFieldChange}
          onValueChange={handleValueChange('workingTime')}
        />
      ),
    },
  ];

  return (
    <Stepper
      steps={steps.map(({ title }) => ({ title }))}
      currentStep={currentStep}
      onStepChange={handleStepChange}
      onNext={handleNext}
      onBack={handleBack}
      isLoading={isSubmitting}
      isNextDisabled={stepHasErrors}
    >
      {steps[currentStep].component}
    </Stepper>
  );
};

export default ContractWizard;
