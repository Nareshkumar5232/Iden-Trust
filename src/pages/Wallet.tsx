import { useState } from 'react';
import { 
  Grid, 
  HStack, 
  Input, 
  InputGroup, 
  InputLeftElement,
  Select,
  Button,
  useDisclosure
} from '@chakra-ui/react';
import { Search, Filter } from 'lucide-react';
import PageLayout from '../components/shared/PageLayout';
import CredentialPortfolio from '../components/wallet/CredentialPortfolio';
import CredentialDetail from '../components/wallet/CredentialDetail';
import PrivacyControls from '../components/wallet/PrivacyControls';
import type { Credential } from '../types';

const Wallet = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedCredential, setSelectedCredential] = useState<Credential | null>(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  // Filter and search handlers
  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleFilter = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setFilterType(event.target.value);
  };

  const handleCredentialSelect = (credential: Credential) => {
    setSelectedCredential(credential);
    onOpen();
  };

  return (
    <PageLayout title="Wallet" description="Manage your digital credentials">
      <Grid gap={6}>
        {/* Search and Filter Bar */}
        <HStack spacing={4}>
          <InputGroup maxW="320px">
            <InputLeftElement>
              <Search size={20} />
            </InputLeftElement>
            <Input
              placeholder="Search credentials"
              value={searchQuery}
              onChange={handleSearch}
            />
          </InputGroup>
          
          <Select
            placeholder="Filter by type"
            value={filterType}
            onChange={handleFilter}
            maxW="200px"
            icon={<Filter size={20} />}
          >
            <option value="all">All Types</option>
            <option value="education">Education</option>
            <option value="employment">Employment</option>
            <option value="citizenship">Citizenship</option>
            <option value="healthcare">Healthcare</option>
            <option value="banking">Banking</option>
          </Select>
          
          <Button 
            variant="outline" 
            leftIcon={<Filter />}
            onClick={onOpen}
          >
            Privacy Settings
          </Button>
        </HStack>

        {/* Credentials Portfolio */}
        <CredentialPortfolio
          searchQuery={searchQuery}
          filterType={filterType}
          onSelect={handleCredentialSelect}
        />

        {/* Credential Detail Modal */}
        <CredentialDetail
          isOpen={isOpen && selectedCredential !== null}
          onClose={onClose}
          credential={selectedCredential}
        />

        {/* Privacy Controls Modal */}
        <PrivacyControls
          isOpen={isOpen && selectedCredential === null}
          onClose={onClose}
        />
      </Grid>
    </PageLayout>
  );
};

export default Wallet;