import { Box, Heading, Text, VStack, SimpleGrid, Card, CardBody, CardHeader, CardFooter, Button, useToast } from '@chakra-ui/react';
import { FileText, Shield, UserCheck, Database, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/shared/PageLayout';

const demoItems = [
  {
    title: 'Identity Verification',
    description: 'Verify user identities using decentralized identifiers and verifiable credentials',
    icon: UserCheck,
    path: '/demos/identity-verification',
    comingSoon: false
  },
  {
    title: 'Document Signing',
    description: 'Sign and verify documents with cryptographic proofs',
    icon: FileText,
    path: '/demos/document-signing',
    comingSoon: true
  },
  {
    title: 'Access Control',
    description: 'Manage access to resources using verifiable credentials',
    icon: Shield,
    path: '/demos/access-control',
    comingSoon: true
  },
  {
    title: 'Data Exchange',
    description: 'Securely exchange verifiable data between parties',
    icon: Database,
    path: '/demos/data-exchange',
    comingSoon: true
  },
  {
    title: 'Cross-Platform Auth',
    description: 'Seamless authentication across different platforms',
    icon: LinkIcon,
    path: '/demos/cross-platform-auth',
    comingSoon: true
  }
];

const Demos = () => {
  const toast = useToast();

  return (
    <PageLayout
      title="Demos"
      description="Explore interactive demonstrations of our identity and verification features"
    >
      <VStack spacing={8} align="stretch">
        <Text color="gray.500" fontSize="lg">
          Try out our interactive demos to see how IdenTrust can work for your use case.
        </Text>
        
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
          {demoItems.map((demo, index) => (
            <Card key={index} variant="outline" _hover={{ transform: 'translateY(-4px)', shadow: 'md' }} transition="all 0.2s">
              <CardHeader pb={2}>
                <Box p={3} bg="blue.50" borderRadius="full" display="inline-flex">
                  <demo.icon size={24} color="#3182ce" />
                </Box>
                <Heading size="md" mt={4} mb={1}>{demo.title}</Heading>
              </CardHeader>
              <CardBody pt={0}>
                <Text color="gray.600">{demo.description}</Text>
              </CardBody>
              <CardFooter pt={0}>
                {demo.comingSoon ? (
                  <Button colorScheme="gray" variant="outline" size="sm" isDisabled>
                    Coming Soon
                  </Button>
                ) : (
                  <Button 
                    as={Link} 
                    to={demo.path}
                    colorScheme="blue" 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      toast({
                        title: 'Demo Loading',
                        description: `Preparing ${demo.title} demo...`,
                        status: 'info',
                        duration: 3000,
                        isClosable: true,
                      });
                    }}
                  >
                    Try Demo
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </SimpleGrid>
      </VStack>
    </PageLayout>
  );
};

export default Demos;
