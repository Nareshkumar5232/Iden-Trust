import { useState } from 'react';
import {
  Box,
  Stepper,
  Step,
  StepIndicator,
  StepStatus,
  StepIcon,
  StepNumber,
  StepTitle,
  StepDescription,
  StepSeparator,
  useSteps,
  useToast,
  Alert,
  AlertIcon,
} from '@chakra-ui/react';
import PageLayout from '../components/shared/PageLayout';
import InstitutionDetails from '../components/issue/InstitutionDetails';
import CredentialForm from '../components/issue/CredentialForm';
import IssuancePreview from '../components/issue/IssuancePreview';
import { useAuth } from '../contexts/AuthContext';
import type { Credential, Institution } from '../types';

const steps = [
  { title: 'Institution Details', description: 'Verify institution details' },
  { title: 'Create Credential', description: 'Define credential attributes' },
  { title: 'Preview & Issue', description: 'Review and issue credential' }
];

const INITIAL_INSTITUTION: Institution = {
  id: '',
  name: '',
  type: 'university',
  address: '',
  website: '',
  verification_level: 'unverified',
  is_active: true,
  joined_date: new Date().toISOString()
};

const INITIAL_CREDENTIAL: Credential = {
  id: 'temp-' + Date.now(), // Will be replaced with blockchain hash
  credential_type: 'education',
  issuer_name: '',
  issuer_type: 'university',
  status: 'active',
  privacy_level: 'public',
  verification_count: 0,
  credential_data: {},
  verification_hash: '',
  issue_date: new Date().toISOString(),
  qr_code: '' // Will be generated on issuance
};

const Issue = () => {
  const { activeStep, setActiveStep } = useSteps({
    index: 0,
    count: steps.length
  });
  
  const [institution, setInstitution] = useState<Institution>(INITIAL_INSTITUTION);
  const [credential, setCredential] = useState<Credential>(INITIAL_CREDENTIAL);
  
  const toast = useToast();
  const { isAuthenticated, wallet } = useAuth();

  if (!isAuthenticated) {
    return (
      <PageLayout title="Issue Credentials">
        <Alert status="warning">
          <AlertIcon />
          Please authenticate to issue credentials.
        </Alert>
      </PageLayout>
    );
  }

  const handleStepChange = (step: number) => {
    setActiveStep(step);
  };

  const handleInstitutionUpdate = (updatedInstitution: Institution) => {
    setInstitution(updatedInstitution);
    
    // Update credential with institution details
    setCredential(prev => ({
      ...prev,
      issuer_name: updatedInstitution.name,
      issuer_type: updatedInstitution.type
    }));
    
    handleStepChange(1);
  };

  const handleCredentialUpdate = (updates: Partial<Credential>) => {
    setCredential(prev => ({
      ...prev,
      ...updates,
      verification_hash: wallet?.address ? `${wallet.address}-${Date.now()}` : prev.verification_hash
    }));
    handleStepChange(2);
  };

  const handleIssuance = async () => {
    try {
      // This would be replaced with actual blockchain interaction
      // For now, generate a QR code and verification hash
      const verificationHash = wallet?.address 
        ? `${wallet.address}-${Date.now()}`
        : `temp-${Date.now()}`;
        
      const qrData = {
        hash: verificationHash,
        issuer: institution.name,
        type: credential.credential_type,
        timestamp: new Date().toISOString()
      };
      
      // In a real implementation, this would be a proper QR code
      const mockQrCode = `data:image/png;base64,${btoa(JSON.stringify(qrData))}`;
      
      // Update credential with final data
      setCredential(prev => ({
        ...prev,
        verification_hash: verificationHash,
        qr_code: mockQrCode
      }));

      toast({
        title: 'Credential Issued',
        description: 'The credential has been successfully issued to the blockchain',
        status: 'success',
        duration: 5000,
        isClosable: true,
      });

      // Reset the form
      setActiveStep(0);
      setInstitution(INITIAL_INSTITUTION);
      setCredential(INITIAL_CREDENTIAL);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to issue credential. Please try again.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <PageLayout title="Issue Credentials">
      <Box>
        <Stepper index={activeStep}>
          {steps.map((step, index) => (
            <Step key={index}>
              <StepIndicator>
                <StepStatus
                  complete={<StepIcon />}
                  incomplete={<StepNumber />}
                  active={<StepNumber />}
                />
              </StepIndicator>

              <Box flexShrink={0}>
                <StepTitle>{step.title}</StepTitle>
                <StepDescription>{step.description}</StepDescription>
              </Box>

              <StepSeparator />
            </Step>
          ))}
        </Stepper>

        <Box mt={8}>
          {activeStep === 0 && (
            <InstitutionDetails
              initialData={institution}
              onSubmit={handleInstitutionUpdate}
            />
          )}

          {activeStep === 1 && (
            <CredentialForm
              initialData={credential}
              onSubmit={handleCredentialUpdate}
              onBack={() => handleStepChange(0)}
            />
          )}

          {activeStep === 2 && (
            <IssuancePreview
              institution={institution}
              credential={credential}
              onBack={() => handleStepChange(1)}
              onIssue={handleIssuance}
            />
          )}
        </Box>
      </Box>
    </PageLayout>
  );
};

export default Issue;