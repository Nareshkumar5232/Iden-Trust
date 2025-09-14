import { Grid, GridItem } from '@chakra-ui/react';
import PageLayout from '../components/shared/PageLayout';
import IdentityCard from '../components/dashboard/IdentityCard';
import StatsGrid from '../components/dashboard/StatsGrid';
import CredentialsList from '../components/dashboard/CredentialsList';
import NetworkStatus from '../components/dashboard/NetworkStatus';
import RecentActivity from '../components/dashboard/RecentActivity';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { identity } = useAuth();

  return (
    <PageLayout
      title="Dashboard"
      description="Manage your digital identity and credentials"
    >
      <Grid
        templateColumns="repeat(12, 1fr)"
        gap={6}
        className="bento-grid"
      >
        {/* Identity Status - Spans 8 columns */}
        <GridItem colSpan={{ base: 12, md: 8 }}>
          <IdentityCard identity={identity} />
        </GridItem>

        {/* Network Status - Spans 4 columns */}
        <GridItem colSpan={{ base: 12, md: 4 }}>
          <NetworkStatus />
        </GridItem>

        {/* Stats Grid - Spans full width */}
        <GridItem colSpan={12}>
          <StatsGrid />
        </GridItem>

        {/* Recent Credentials - Spans 8 columns */}
        <GridItem colSpan={{ base: 12, lg: 8 }}>
          <CredentialsList />
        </GridItem>

        {/* Recent Activity - Spans 4 columns */}
        <GridItem colSpan={{ base: 12, lg: 4 }}>
          <RecentActivity />
        </GridItem>
      </Grid>
    </PageLayout>
  );
};

export default Dashboard;