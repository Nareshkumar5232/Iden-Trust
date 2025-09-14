import { SimpleGrid, Box, Stat, StatLabel, StatNumber, StatHelpText, Icon } from '@chakra-ui/react';
import { Wallet, Shield, Activity, Users } from 'lucide-react';

const StatCard = ({ label, value, icon, helpText }: {
  label: string;
  value: string | number;
  icon: any;
  helpText?: string;
}) => {
  return (
    <Box className="glass-card" p={6}>
      <Stat>
        <StatLabel fontSize="sm" color="gray.400" display="flex" alignItems="center" gap={2}>
          <Icon as={icon} />
          {label}
        </StatLabel>
        <StatNumber fontSize="2xl" fontWeight="bold" mt={2}>
          {value}
        </StatNumber>
        {helpText && (
          <StatHelpText fontSize="xs" color="gray.400">
            {helpText}
          </StatHelpText>
        )}
      </Stat>
    </Box>
  );
};

const StatsGrid = () => {
  return (
    <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
      <StatCard
        label="Active Credentials"
        value={12}
        icon={Wallet}
        helpText="3 pending verifications"
      />
      <StatCard
        label="Trust Score"
        value="87/100"
        icon={Shield}
        helpText="Premium verification level"
      />
      <StatCard
        label="Recent Activity"
        value={24}
        icon={Activity}
        helpText="Last 30 days"
      />
      <StatCard
        label="Network Institutions"
        value={156}
        icon={Users}
        helpText="Connected issuers and verifiers"
      />
    </SimpleGrid>
  );
};

export default StatsGrid;