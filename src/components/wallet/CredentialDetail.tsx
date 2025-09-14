import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  VStack,
  HStack,
  Text,
  Badge,
  Box,
  Divider,
  Button,
  useToast
} from '@chakra-ui/react';
import { QRCodeSVG } from 'qrcode.react';
import { Shield, Download, Share2, Eye, Lock } from 'lucide-react';
import type { Credential } from '../../types';

interface CredentialDetailProps {
  credential: Credential | null;
  isOpen: boolean;
  onClose: () => void;
}

const CredentialDetail = ({ credential, isOpen, onClose }: CredentialDetailProps) => {
  const toast = useToast();

  if (!credential) return null;

  const handleShare = () => {
    // Implement sharing logic
    toast({
      title: 'Sharing credential...',
      description: 'This feature will be implemented soon.',
      status: 'info',
      duration: 3000,
    });
  };

  const handleDownload = () => {
    // Implement download logic
    toast({
      title: 'Downloading credential...',
      description: 'This feature will be implemented soon.',
      status: 'info',
      duration: 3000,
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay backdropFilter="blur(10px)" />
      <ModalContent className="glass-card">
        <ModalHeader>Credential Details</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={6} align="stretch" pb={6}>
            {/* Header Section */}
            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="xl" fontWeight="bold">
                  {credential.credential_type.charAt(0).toUpperCase() + 
                   credential.credential_type.slice(1)}
                </Text>
                <Text color="gray.400">
                  Issued by {credential.issuer_name}
                </Text>
              </VStack>
              <Badge 
                colorScheme={
                  credential.status === 'active' ? 'green' :
                  credential.status === 'revoked' ? 'red' : 
                  'yellow'
                }
                p={2}
                borderRadius="md"
              >
                {credential.status.toUpperCase()}
              </Badge>
            </HStack>

            <Divider />

            {/* QR Code Section */}
            <Box bg="whiteAlpha.100" p={6} borderRadius="md" textAlign="center">
              <QRCodeSVG 
                value={credential.verification_hash}
                size={200}
                level="H"
                includeMargin
                style={{ margin: '0 auto' }}
              />
              <Text mt={2} fontSize="sm" color="gray.400">
                Scan to verify this credential
              </Text>
            </Box>

            {/* Metadata Section */}
            <VStack spacing={4} align="stretch">
              <HStack justify="space-between">
                <Text color="gray.400">Verification Hash</Text>
                <Text fontFamily="mono" fontSize="sm">
                  {credential.verification_hash}
                </Text>
              </HStack>
              
              <HStack justify="space-between">
                <Text color="gray.400">Issue Date</Text>
                <Text>{new Date(credential.issue_date).toLocaleDateString()}</Text>
              </HStack>

              <HStack justify="space-between">
                <Text color="gray.400">Privacy Level</Text>
                <HStack>
                  <Lock size={16} />
                  <Text>{credential.privacy_level}</Text>
                </HStack>
              </HStack>

              <HStack justify="space-between">
                <Text color="gray.400">Verification Count</Text>
                <HStack>
                  <Shield size={16} />
                  <Text>{credential.verification_count}</Text>
                </HStack>
              </HStack>
            </VStack>

            <Divider />

            {/* Actions */}
            <HStack spacing={4} justify="flex-end">
              <Button
                leftIcon={<Eye />}
                variant="ghost"
                onClick={() => {}}
              >
                Preview
              </Button>
              <Button
                leftIcon={<Share2 />}
                variant="ghost"
                onClick={handleShare}
              >
                Share
              </Button>
              <Button
                leftIcon={<Download />}
                colorScheme="teal"
                onClick={handleDownload}
              >
                Download
              </Button>
            </HStack>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default CredentialDetail;