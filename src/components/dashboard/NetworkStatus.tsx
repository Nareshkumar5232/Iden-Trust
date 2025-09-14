import { Box, VStack, HStack, Text, Badge, Progress, Icon } from '@chakra-ui/react';
import { Activity, Cloud, Zap } from 'lucide-react';

const NetworkStatus = () => {
  // In a real app, these would come from your blockchain/network monitoring
  const isOnline = navigator.onLine;
  const blockchainLatency = 120; // ms
  const nodeCount = 245;
  
  return (
    <Box className="glass-card" p={6}>
      <VStack spacing={4} align="stretch">
        <HStack justify="space-between">
          <Text fontWeight="medium">Network Status</Text>
          <Badge 
            colorScheme={isOnline ? 'green' : 'red'}
            variant="solid"
          >
            {isOnline ? 'ONLINE' : 'OFFLINE'}
          </Badge>
        </HStack>

        <VStack spacing={3} align="stretch">
          {/* Blockchain Status */}
          <HStack>
            <Icon as={Activity} />
            <Text flex="1">Blockchain Latency</Text>
            <Text color={blockchainLatency < 200 ? 'green.400' : 'yellow.400'}>
              {blockchainLatency}ms
            </Text>
          </HStack>
          <Progress 
            value={(200 - blockchainLatency) / 2} 
            size="sm"
            colorScheme={blockchainLatency < 200 ? 'green' : 'yellow'}
          />

          {/* Node Status */}
          <HStack>
            <Icon as={Cloud} />
            <Text flex="1">Active Nodes</Text>
            <Text color="green.400">{nodeCount}</Text>
          </HStack>
          <Progress value={80} size="sm" colorScheme="green" />

          {/* ZK-Proof Activity */}
          <HStack>
            <Icon as={Zap} />
            <Text flex="1">ZK-Proof Activity</Text>
            <Badge colorScheme="purple">Active</Badge>
          </HStack>
          <Progress value={65} size="sm" colorScheme="purple" />
        </VStack>
      </VStack>
    </Box>
  );
};

export default NetworkStatus;