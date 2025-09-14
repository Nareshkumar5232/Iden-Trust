import { Box, VStack, HStack, Text, Badge, SimpleGrid } from '@chakra-ui/react';
import { FileText, Award, Briefcase, Heart, Building2, Vote } from 'lucide-react';
import type { Credential } from '../../types';

const MOCK_CREDENTIALS: Credential[] = [
  {
    id: '1',
    credential_type: 'citizenship',
    issuer_name: 'National ID Authority',
    issuer_type: 'government',
    credential_data: {},
    verification_hash: '0x123...',
    issue_date: '2025-01-15',
    qr_code: 'data:image/png;base64,...',
    verification_count: 12,
    status: 'active',
    privacy_level: 'private'
  },
  {
    id: '2',
    credential_type: 'education',
    issuer_name: 'Stanford University',
    issuer_type: 'university',
    credential_data: {},
    verification_hash: '0x456...',
    issue_date: '2025-03-20',
    qr_code: 'data:image/png;base64,...',
    verification_count: 5,
    status: 'active',
    privacy_level: 'selective'
  }
];

const getCredentialIcon = (type: string) => {
  switch (type) {
    case 'citizenship':
      return FileText;
    case 'education':
      return Award;
    case 'employment':
      return Briefcase;
    case 'healthcare':
      return Heart;
    case 'banking':
      return Building2;
    case 'voting_eligibility':
      return Vote;
    default:
      return FileText;
  }
};

const CredentialCard = ({ credential }: { credential: Credential }) => {
  const Icon = getCredentialIcon(credential.credential_type);
  
  return (
    <Box 
      className="glass-card" 
      p={4}
      cursor="pointer"
      transition="all 0.3s"
      _hover={{ transform: 'translateY(-2px)' }}
    >
      <VStack spacing={3} align="stretch">
        <HStack>
          <Icon size={20} />
          <Text fontWeight="medium" flex={1}>
            {credential.credential_type.charAt(0).toUpperCase() + 
             credential.credential_type.slice(1)}
          </Text>
          <Badge 
            colorScheme={
              credential.status === 'active' ? 'green' :
              credential.status === 'revoked' ? 'red' : 
              'yellow'
            }
          >
            {credential.status.toUpperCase()}
          </Badge>
        </HStack>

        <Text fontSize="sm" color="gray.400">
          Issued by {credential.issuer_name}
        </Text>

        <HStack justify="space-between" fontSize="xs" color="gray.500">
          <Text>Verified {credential.verification_count} times</Text>
          <Badge 
            colorScheme={
              credential.privacy_level === 'private' ? 'purple' :
              credential.privacy_level === 'selective' ? 'blue' :
              'green'
            }
            variant="subtle"
          >
            {credential.privacy_level}
          </Badge>
        </HStack>
      </VStack>
    </Box>
  );
};

const CredentialsList = () => {
  return (
    <Box className="glass-card" p={6}>
      <Text fontWeight="medium" mb={4}>Recent Credentials</Text>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
        {MOCK_CREDENTIALS.map((credential) => (
          <CredentialCard key={credential.id} credential={credential} />
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default CredentialsList;