import { useState } from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Button,
  Input,
  useToast,
  Alert,
  AlertIcon,
} from '@chakra-ui/react';
import { QrCode as QRIcon, Hash } from 'lucide-react';
import QRScanner from '../components/verify/QRScanner';
import VerificationHistory from '../components/verify/VerificationHistory';
import PageLayout from '../components/shared/PageLayout';
import type { Credential } from '../types';

interface VerificationResult {
  success: boolean;
  message: string;
  credential: Credential;
  timestamp: string;
}

const mockCredential = (hash: string): Credential => ({
  id: hash,
  credential_type: 'education',
  issuer_name: 'Stanford University',
  issuer_type: 'university',
  credential_data: {
    degree: 'Bachelor of Science',
    major: 'Computer Science',
    graduation_year: '2023'
  },
  verification_hash: hash,
  issue_date: new Date().toISOString(),
  qr_code: `qr_${hash}`,
  verification_count: 1,
  status: 'active',
  privacy_level: 'public'
});

const Verify = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [manualHash, setManualHash] = useState('');
  const [verificationHistory, setVerificationHistory] = useState<VerificationResult[]>([]);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const toast = useToast();

  const createVerificationResult = (hash: string): VerificationResult => ({
    success: true,
    message: 'Credential verified successfully',
    timestamp: new Date().toISOString(),
    credential: mockCredential(hash)
  });

  const handleVerificationResult = (hash: string) => {
    const result = createVerificationResult(hash);
    setVerificationResult(result);
    setVerificationHistory(prev => [...prev, result]);
    toast({
      title: 'Verification Complete',
      description: result.message,
      status: 'success',
      duration: 5000,
      isClosable: true,
    });
  };

  const handleQRScan = (hash: string) => {
    setIsScanning(false);
    handleVerificationResult(hash);
  };

  const handleManualVerification = () => {
    if (!manualHash) {
      toast({
        title: 'Error',
        description: 'Please enter a verification hash',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    handleVerificationResult(manualHash);
    setManualHash('');
  };

  return (
    <PageLayout title="Verify Credentials">
      <Box p={4}>
        <Tabs variant="enclosed">
          <TabList>
            <Tab>QR Code Scanner</Tab>
            <Tab>Manual Hash</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <VStack spacing={4} align="stretch">
                {isScanning ? (
                  <Box p={4} borderWidth={1} borderRadius="md">
                    <QRScanner 
                      onResult={handleQRScan}
                      onError={(error) => {
                        toast({
                          title: 'Scanning Error',
                          description: error.message,
                          status: 'error',
                          duration: 3000,
                          isClosable: true,
                        });
                      }}
                    />
                    <Button mt={4} onClick={() => setIsScanning(false)}>
                      Cancel Scanning
                    </Button>
                  </Box>
                ) : (
                  <Button
                    leftIcon={<QRIcon />}
                    onClick={() => setIsScanning(true)}
                  >
                    Start QR Scanner
                  </Button>
                )}
              </VStack>
            </TabPanel>
            <TabPanel>
              <VStack spacing={4} align="stretch">
                <HStack>
                  <Input
                    placeholder="Enter verification hash"
                    value={manualHash}
                    onChange={(e) => setManualHash(e.target.value)}
                  />
                  <Button
                    leftIcon={<Hash />}
                    onClick={handleManualVerification}
                  >
                    Verify
                  </Button>
                </HStack>
              </VStack>
            </TabPanel>
          </TabPanels>
        </Tabs>

        {verificationResult && (
          <Alert
            status={verificationResult.success ? 'success' : 'error'}
            mt={4}
          >
            <AlertIcon />
            <Text>{verificationResult.message}</Text>
          </Alert>
        )}

        {verificationHistory.length > 0 && (
          <Box mt={8}>
            <VerificationHistory history={verificationHistory} />
          </Box>
        )}
      </Box>
    </PageLayout>
  );
};

export default Verify;