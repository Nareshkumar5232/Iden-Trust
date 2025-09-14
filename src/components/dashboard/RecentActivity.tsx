import { Box, VStack, HStack, Text, Icon, Badge } from '@chakra-ui/react';
import { Shield, Check, AlertCircle } from 'lucide-react';
import type { Verification } from '../../types';

const MOCK_ACTIVITIES: Verification[] = [
  {
    id: '1',
    credential_id: '1',
    verifier_name: 'Bank of Trust',
    verification_type: 'KYC',
    verification_result: true,
    verification_method: 'online',
    is_offline: false,
    verification_metadata: {},
    timestamp: new Date().toISOString()
  },
  {
    id: '2',
    credential_id: '2',
    verifier_name: 'University Portal',
    verification_type: 'qualification',
    verification_result: true,
    verification_method: 'QR',
    is_offline: true,
    verification_metadata: {},
    timestamp: new Date(Date.now() - 3600000).toISOString()
  }
];

const ActivityItem = ({ activity }: { activity: Verification }) => {
  const getTimeAgo = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <HStack spacing={3} p={3} borderRadius="md" bg="whiteAlpha.50">
      <Icon 
        as={activity.verification_result ? Check : AlertCircle}
        color={activity.verification_result ? 'green.400' : 'red.400'}
      />
      <VStack spacing={1} align="start" flex={1}>
        <Text fontSize="sm" fontWeight="medium">
          {activity.verifier_name}
        </Text>
        <Text fontSize="xs" color="gray.400">
          Verified {activity.verification_type}
        </Text>
      </VStack>
      <VStack spacing={1} align="end">
        <Badge 
          size="sm"
          colorScheme={activity.is_offline ? 'orange' : 'blue'}
        >
          {activity.verification_method}
        </Badge>
        <Text fontSize="xs" color="gray.500">
          {getTimeAgo(activity.timestamp)}
        </Text>
      </VStack>
    </HStack>
  );
};

const RecentActivity = () => {
  return (
    <Box className="glass-card" p={6}>
      <HStack mb={4}>
        <Icon as={Shield} />
        <Text fontWeight="medium">Recent Activity</Text>
      </HStack>
      <VStack spacing={3} align="stretch">
        {MOCK_ACTIVITIES.map((activity) => (
          <ActivityItem key={activity.id} activity={activity} />
        ))}
      </VStack>
    </Box>
  );
};

export default RecentActivity;