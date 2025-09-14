import { useState } from 'react';
import {
  VStack,
  Text,
  Box,
  SimpleGrid,
  Badge,
  Icon,
} from '@chakra-ui/react';
import { Clock, Check, X } from 'lucide-react';
import type { VerificationResult } from '../../types';

interface VerificationHistoryProps {
  history: VerificationResult[];
}

const getTimeAgo = (timestamp: string) => {
  const diff = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

const VerificationHistory: React.FC<VerificationHistoryProps> = ({ history }) => {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const toggleExpand = (timestamp: string) => {
    setExpandedItem(expandedItem === timestamp ? null : timestamp);
  };

  if (!history.length) {
    return (
      <Box p={6} textAlign="center" color="gray.400">
        <Text>No verification history yet.</Text>
        <Text fontSize="sm" mt={2}>
          Scan a QR code or enter a verification hash to get started.
        </Text>
      </Box>
    );
  }

  return (
    <VStack spacing={4} align="stretch">
      {history.map((result) => (
        <Box
          key={result.timestamp}
          className="glass-card"
          p={4}
          cursor="pointer"
          onClick={() => toggleExpand(result.timestamp)}
          transition="all 0.2s"
          _hover={{ transform: 'translateY(-2px)' }}
        >
          <SimpleGrid columns={2} spacing={4}>
            <Box>
              <Text fontWeight="medium">
                {result.credential?.credential_type
                  .split('_')
                  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(' ')}
              </Text>
              <Text fontSize="sm" color="gray.400">
                {result.credential?.issuer_name}
              </Text>
            </Box>
            <Box textAlign="right">
              <Badge
                colorScheme={result.success ? 'green' : 'red'}
                display="inline-flex"
                alignItems="center"
                gap={1}
              >
                <Icon as={result.success ? Check : X} boxSize={3} />
                {result.success ? 'Valid' : 'Invalid'}
              </Badge>
              <Text fontSize="sm" color="gray.400" mt={1}>
                <Icon as={Clock} boxSize={3} style={{ marginRight: '4px' }} />
                {getTimeAgo(result.timestamp)}
              </Text>
            </Box>
          </SimpleGrid>

          {expandedItem === result.timestamp && result.credential && (
            <Box mt={4} pt={4} borderTop="1px" borderColor="whiteAlpha.200">
              <SimpleGrid columns={2} spacing={4}>
                <Box>
                  <Text fontSize="sm" color="gray.400">
                    Verification Hash
                  </Text>
                  <Text fontSize="sm" fontFamily="mono">
                    {result.credential.verification_hash.slice(0, 16)}...
                  </Text>
                </Box>
                <Box>
                  <Text fontSize="sm" color="gray.400">
                    Privacy Level
                  </Text>
                  <Badge
                    colorScheme={
                      result.credential.privacy_level === 'private'
                        ? 'purple'
                        : result.credential.privacy_level === 'selective'
                        ? 'blue'
                        : 'green'
                    }
                  >
                    {result.credential.privacy_level.toUpperCase()}
                  </Badge>
                </Box>
                <Box>
                  <Text fontSize="sm" color="gray.400">
                    Issue Date
                  </Text>
                  <Text fontSize="sm">
                    {new Date(result.credential.issue_date).toLocaleDateString()}
                  </Text>
                </Box>
                <Box>
                  <Text fontSize="sm" color="gray.400">
                    Verification Count
                  </Text>
                  <Text fontSize="sm">
                    {result.credential.verification_count} time
                    {result.credential.verification_count !== 1 ? 's' : ''}
                  </Text>
                </Box>
              </SimpleGrid>
            </Box>
          )}
        </Box>
      ))}
    </VStack>
  );
};

export default VerificationHistory;