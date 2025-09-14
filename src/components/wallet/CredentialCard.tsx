import React from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Icon,
  IconButton,
  Badge,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Table,
  Tbody,
  Tr,
  Td,
  Heading,
  Tooltip,
} from '@chakra-ui/react';
import { Award, Trash2, Eye, Shield } from 'lucide-react';
import { VerifiableCredential } from '../../types/identity';

interface CredentialCardProps {
  credential: VerifiableCredential;
  onDelete: () => void;
}

const CredentialCard: React.FC<CredentialCardProps> = ({ credential, onDelete }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const isExpired = credential.expirationDate && new Date(credential.expirationDate) < new Date();

  const getCredentialColor = () => {
    if (isExpired) return 'red';
    if (credential.type.includes('EducationalCredential')) return 'blue';
    if (credential.type.includes('ProfessionalCredential')) return 'green';
    if (credential.type.includes('IdentityCredential')) return 'purple';
    return 'gray';
  };

  return (
    <>
      <Box
        borderWidth="1px"
        borderRadius="lg"
        p={4}
        className="glass-card"
        position="relative"
        transition="all 0.2s"
        _hover={{ transform: 'translateY(-2px)' }}
      >
        <VStack align="stretch" spacing={4}>
          <HStack justify="space-between">
            <HStack>
              <Icon as={Award} boxSize={6} color={`${getCredentialColor()}.400`} />
              <VStack align="start" spacing={0}>
                <Text fontWeight="bold" fontSize="md">
                  {credential.type[credential.type.length - 1].replace('Credential', '')}
                </Text>
                <Text fontSize="sm" color="gray.500">
                  {new URL(credential.issuer).hostname}
                </Text>
              </VStack>
            </HStack>
            <HStack>
              <Tooltip label="View Details">
                <IconButton
                  aria-label="View credential details"
                  icon={<Icon as={Eye} />}
                  variant="ghost"
                  size="sm"
                  onClick={onOpen}
                />
              </Tooltip>
              <Tooltip label="Delete">
                <IconButton
                  aria-label="Delete credential"
                  icon={<Icon as={Trash2} />}
                  variant="ghost"
                  size="sm"
                  onClick={onDelete}
                />
              </Tooltip>
            </HStack>
          </HStack>

          <Box>
            <Badge colorScheme={getCredentialColor()}>
              {isExpired ? 'Expired' : 'Valid'}
            </Badge>
            {credential.proof.type.includes('ZKP') && (
              <Tooltip label="Zero-Knowledge Proof Supported">
                <Badge ml={2} variant="outline">
                  <HStack spacing={1}>
                    <Icon as={Shield} size="xs" />
                    <Text>ZKP</Text>
                  </HStack>
                </Badge>
              </Tooltip>
            )}
          </Box>
        </VStack>
      </Box>

      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Credential Details</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <VStack align="stretch" spacing={6}>
              <Box>
                <Heading size="sm" mb={2}>
                  General Information
                </Heading>
                <Table variant="simple" size="sm">
                  <Tbody>
                    <Tr>
                      <Td fontWeight="bold">ID</Td>
                      <Td fontSize="sm" fontFamily="mono">
                        {credential.id}
                      </Td>
                    </Tr>
                    <Tr>
                      <Td fontWeight="bold">Issuer</Td>
                      <Td>{credential.issuer}</Td>
                    </Tr>
                    <Tr>
                      <Td fontWeight="bold">Issued Date</Td>
                      <Td>{new Date(credential.issuanceDate).toLocaleDateString()}</Td>
                    </Tr>
                    {credential.expirationDate && (
                      <Tr>
                        <Td fontWeight="bold">Expires</Td>
                        <Td>
                          <Text color={isExpired ? 'red.500' : undefined}>
                            {new Date(credential.expirationDate).toLocaleDateString()}
                          </Text>
                        </Td>
                      </Tr>
                    )}
                  </Tbody>
                </Table>
              </Box>

              <Box>
                <Heading size="sm" mb={2}>
                  Credential Subject
                </Heading>
                <Table variant="simple" size="sm">
                  <Tbody>
                    {Object.entries(credential.credentialSubject)
                      .filter(([key]) => key !== 'id')
                      .map(([key, value]) => (
                        <Tr key={key}>
                          <Td fontWeight="bold">{key}</Td>
                          <Td>{String(value)}</Td>
                        </Tr>
                      ))}
                  </Tbody>
                </Table>
              </Box>

              <Box>
                <Heading size="sm" mb={2}>
                  Proof
                </Heading>
                <Table variant="simple" size="sm">
                  <Tbody>
                    <Tr>
                      <Td fontWeight="bold">Type</Td>
                      <Td>{credential.proof.type}</Td>
                    </Tr>
                    <Tr>
                      <Td fontWeight="bold">Created</Td>
                      <Td>{new Date(credential.proof.created).toLocaleDateString()}</Td>
                    </Tr>
                    <Tr>
                      <Td fontWeight="bold">Purpose</Td>
                      <Td>{credential.proof.proofPurpose}</Td>
                    </Tr>
                  </Tbody>
                </Table>
              </Box>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default CredentialCard;