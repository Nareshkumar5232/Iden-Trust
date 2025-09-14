import { 
  SimpleGrid, 
  Box, 
  VStack, 
  HStack, 
  Text, 
  Badge, 
  Icon,
  IconButton,
  Tooltip
} from '@chakra-ui/react';
import { FileText, Award, Briefcase, Heart, Building2, Vote, Eye, Share2, Download } from 'lucide-react';
import type { Credential } from '../../types';

// Mock data - In real app, this would come from your state management
const MOCK_CREDENTIALS: Credential[] = [
  {
    id: '1',
    credential_type: 'citizenship',
    issuer_name: 'National ID Authority',
    issuer_type: 'government',
    credential_data: {
      nationality: 'United States',
      documentNumber: 'US-123456789'
    },
    verification_hash: '0x123...',
    issue_date: '2025-01-15',
    qr_code: 'data:image/png;base64,...',
    verification_count: 12,
    status: 'active',
    privacy_level: 'private'
  },
  // Add more mock credentials...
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

interface CredentialCardProps {
  credential: Credential;
  onSelect: (credential: Credential) => void;
}

const CredentialCard = ({ credential, onSelect }: CredentialCardProps) => {
  const CredIcon = getCredentialIcon(credential.credential_type);
  
  return (
    <Box 
      className="glass-card" 
      p={4}
      cursor="pointer"
      onClick={() => onSelect(credential)}
      transition="all 0.3s"
      _hover={{ transform: 'translateY(-2px)' }}
    >
      <VStack spacing={4} align="stretch">
        <HStack justify="space-between">
          <HStack>
            <Icon as={CredIcon} boxSize={5} />
            <Text fontWeight="medium">
              {credential.credential_type.charAt(0).toUpperCase() + 
               credential.credential_type.slice(1)}
            </Text>
          </HStack>
          <Badge 
            colorScheme={
              credential.status === 'active' ? 'green' :
              credential.status === 'revoked' ? 'red' : 
              'yellow'
            }
          >
            {credential.status}
          </Badge>
        </HStack>

        <VStack align="start" spacing={1}>
          <Text fontSize="sm" color="gray.400">
            Issued by
          </Text>
          <Text fontSize="sm" fontWeight="medium">
            {credential.issuer_name}
          </Text>
        </VStack>

        <HStack justify="space-between" align="center">
          <Text fontSize="xs" color="gray.500">
            Verified {credential.verification_count} times
          </Text>
          <HStack spacing={2}>
            <Tooltip label="View Details">
              <IconButton
                aria-label="View"
                icon={<Eye size={16} />}
                size="sm"
                variant="ghost"
              />
            </Tooltip>
            <Tooltip label="Share">
              <IconButton
                aria-label="Share"
                icon={<Share2 size={16} />}
                size="sm"
                variant="ghost"
              />
            </Tooltip>
            <Tooltip label="Download">
              <IconButton
                aria-label="Download"
                icon={<Download size={16} />}
                size="sm"
                variant="ghost"
              />
            </Tooltip>
          </HStack>
        </HStack>
      </VStack>
    </Box>
  );
};

interface CredentialPortfolioProps {
  searchQuery: string;
  filterType: string;
  onCredentialSelect: (credential: Credential) => void;
}

const CredentialPortfolio = ({
  searchQuery,
  filterType,
  onCredentialSelect
}: CredentialPortfolioProps) => {
  // Filter and search credentials
  const filteredCredentials = MOCK_CREDENTIALS.filter(cred => {
    const matchesSearch = cred.issuer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         cred.credential_type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || cred.credential_type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
      {filteredCredentials.map((credential) => (
        <CredentialCard
          key={credential.id}
          credential={credential}
          onSelect={onCredentialSelect}
        />
      ))}
    </SimpleGrid>
  );
};

export default CredentialPortfolio;