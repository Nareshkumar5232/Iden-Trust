import {
  Box,
  Text,
  Badge,
  Grid,
  Button,
  HStack,
  VStack,
  useToast,
  Divider
} from '@chakra-ui/react';
import { QRCodeSVG } from 'qrcode.react';
import type { Institution, Credential } from '../../types';

interface IssuancePreviewProps {
  institution: Institution;
  credential: Credential;
  onIssue: () => void;
  onBack: () => void;
}

const InfoItem = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <VStack align="start" spacing={2}>
    <Text color="gray.400" fontSize="sm">{label}</Text>
    {children}
  </VStack>
);

const CredentialQR = ({ data }: { data: Credential }) => {
  const qrData = JSON.stringify({
    type: data.credential_type,
    issuer: data.issuer_name,
    hash: data.verification_hash,
    timestamp: data.issue_date
  });

  return (
    <Box bg="white" p={4} borderRadius="md" alignSelf="center">
      <QRCodeSVG
        value={qrData}
        size={180}
        level="H"
        includeMargin
      />
    </Box>
  );
};

const IssuancePreview = ({
  institution,
  credential,
  onIssue,
  onBack
}: IssuancePreviewProps) => {
  const toast = useToast();

  const handleIssue = async () => {
    try {
      await onIssue();
    } catch (error) {
      toast({
        title: "Issuance Failed",
        description: "There was an error issuing the credential. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <VStack spacing={6} align="stretch" className="glass-card" p={6}>
      <Text fontSize="xl" fontWeight="medium">Credential Preview</Text>

      <Grid templateColumns="1fr auto" gap={8}>
        <VStack align="stretch" spacing={6}>
          {/* Institution Details */}
          <Box>
            <Text fontSize="lg" fontWeight="medium" mb={4}>Issuing Institution</Text>
            <Grid templateColumns="repeat(2, 1fr)" gap={4}>
              <InfoItem label="Name">
                <Text>{institution.name}</Text>
              </InfoItem>
              <InfoItem label="Type">
                <Badge variant="subtle" colorScheme="brand">
                  {institution.type}
                </Badge>
              </InfoItem>
              <InfoItem label="Verification Level">
                <Badge colorScheme={
                  institution.verification_level === 'verified' ? 'green' :
                  institution.verification_level === 'pending' ? 'yellow' : 'red'
                }>
                  {institution.verification_level.toUpperCase()}
                </Badge>
              </InfoItem>
              <InfoItem label="Status">
                <Badge colorScheme={institution.is_active ? 'green' : 'red'}>
                  {institution.is_active ? 'ACTIVE' : 'INACTIVE'}
                </Badge>
              </InfoItem>
            </Grid>
          </Box>

          <Divider />

          {/* Credential Details */}
          <Box>
            <Text fontSize="lg" fontWeight="medium" mb={4}>Credential Details</Text>
            <Grid templateColumns="repeat(2, 1fr)" gap={4}>
              <InfoItem label="Type">
                <Text>{credential.credential_type}</Text>
              </InfoItem>
              <InfoItem label="Privacy Level">
                <Badge colorScheme={
                  credential.privacy_level === 'private' ? 'purple' :
                  credential.privacy_level === 'selective' ? 'blue' : 'green'
                }>
                  {credential.privacy_level.toUpperCase()}
                </Badge>
              </InfoItem>
              <InfoItem label="Status">
                <Badge colorScheme={
                  credential.status === 'active' ? 'green' :
                  credential.status === 'revoked' ? 'red' : 'yellow'
                }>
                  {credential.status.toUpperCase()}
                </Badge>
              </InfoItem>
              <InfoItem label="Issue Date">
                <Text>{new Date(credential.issue_date).toLocaleDateString()}</Text>
              </InfoItem>
            </Grid>
          </Box>

          <Divider />

          {/* Credential Data Preview */}
          <Box>
            <Text fontSize="lg" fontWeight="medium" mb={4}>Credential Data</Text>
            <Box 
              bg="whiteAlpha.50" 
              p={4} 
              borderRadius="md"
              fontFamily="mono"
              fontSize="sm"
              whiteSpace="pre-wrap"
            >
              {JSON.stringify(credential.credential_data, null, 2)}
            </Box>
          </Box>
        </VStack>

        {/* QR Code */}
        <VStack spacing={4} minW="200px">
          <CredentialQR data={credential} />
          <Text fontSize="sm" color="gray.400" textAlign="center">
            Scan to verify credential
          </Text>
        </VStack>
      </Grid>

      <HStack justify="flex-end" spacing={4} pt={4}>
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button colorScheme="brand" onClick={handleIssue}>
          Issue Credential
        </Button>
      </HStack>
    </VStack>
  );
};

export default IssuancePreview;