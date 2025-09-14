import { Box, Heading, Text, Badge, VStack, HStack, Icon, Button } from '@chakra-ui/react';
import { Shield, User, Globe, Key } from 'lucide-react';
import type { Identity } from '../../types';

interface IdentityCardProps {
  identity: Identity | null;
}

const IdentityCard = ({ identity }: IdentityCardProps) => {
  if (!identity) {
    return (
      <Box className="glass-card" p={6}>
        <VStack spacing={4} align="center">
          <Icon as={User} boxSize={12} color="gray.400" />
          <Heading size="md">No Identity Connected</Heading>
          <Text color="gray.400">Connect your wallet to manage your digital identity</Text>
          <Button colorScheme="teal" size="lg">
            Connect Wallet
          </Button>
        </VStack>
      </Box>
    );
  }

  return (
    <Box className="glass-card" p={6}>
      <VStack spacing={6} align="stretch">
        <HStack justify="space-between">
          <Heading size="md">Identity Status</Heading>
          <Badge
            colorScheme={
              identity.verification_level === 'premium' ? 'purple' :
              identity.verification_level === 'enhanced' ? 'blue' :
              identity.verification_level === 'basic' ? 'green' :
              'gray'
            }
            p={2}
            borderRadius="md"
          >
            {identity.verification_level.toUpperCase()}
          </Badge>
        </HStack>

        <HStack spacing={8}>
          <VStack align="start" flex={1}>
            <Text color="gray.400">Full Name</Text>
            <Text fontSize="lg" fontWeight="medium">
              {identity.full_name || 'Not Set'}
            </Text>
          </VStack>

          <VStack align="start" flex={1}>
            <Text color="gray.400">Nationality</Text>
            <HStack>
              <Icon as={Globe} />
              <Text fontSize="lg" fontWeight="medium">
                {identity.nationality || 'Not Set'}
              </Text>
            </HStack>
          </VStack>
        </HStack>

        <HStack spacing={8}>
          <VStack align="start" flex={1}>
            <Text color="gray.400">Verification Level</Text>
            <HStack>
              <Icon as={Shield} />
              <Text fontSize="lg" fontWeight="medium">
                {identity.verification_level.charAt(0).toUpperCase() + 
                 identity.verification_level.slice(1)}
              </Text>
            </HStack>
          </VStack>

          <VStack align="start" flex={1}>
            <Text color="gray.400">Wallet Address</Text>
            <HStack>
              <Icon as={Key} />
              <Text fontSize="sm" fontFamily="mono">
                {`${identity.wallet_address.slice(0, 6)}...${identity.wallet_address.slice(-4)}`}
              </Text>
            </HStack>
          </VStack>
        </HStack>

        <Button colorScheme="purple" size="sm" alignSelf="flex-end">
          Upgrade Verification
        </Button>
      </VStack>
    </Box>
  );
};

export default IdentityCard;