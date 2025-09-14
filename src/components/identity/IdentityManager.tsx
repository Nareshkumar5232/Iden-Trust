import { useState } from 'react';
import {
  Box,
  VStack,
  Button,
  Text,
  useToast,
  Card,
  CardBody,
  CardHeader,
  Heading,
  Input,
  FormControl,
  FormLabel,
  HStack,
  Icon,
  Badge,
} from '@chakra-ui/react';
import { Shield, Key, RefreshCw } from 'lucide-react';
import { useIdentity } from '../../contexts/IdentityContext';

const IdentityManager = () => {
  const { did, isAuthenticated, createIdentity, backupIdentity, recoverIdentity } = useIdentity();
  const [recoveryPhrase, setRecoveryPhrase] = useState('');
  const [backupPassword, setBackupPassword] = useState('');
  const toast = useToast();

  const handleCreateIdentity = async () => {
    try {
      await createIdentity();
      toast({
        title: 'Identity Created',
        description: 'Your decentralized identity has been created successfully.',
        status: 'success',
        duration: 5000,
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create identity. Please try again.',
        status: 'error',
        duration: 5000,
      });
    }
  };

  const handleBackup = async () => {
    if (!backupPassword) {
      toast({
        title: 'Error',
        description: 'Please enter a backup password.',
        status: 'error',
        duration: 3000,
      });
      return;
    }

    try {
      await backupIdentity(backupPassword);
      toast({
        title: 'Backup Created',
        description: 'Your identity has been backed up successfully.',
        status: 'success',
        duration: 5000,
      });
      setBackupPassword('');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to backup identity. Please try again.',
        status: 'error',
        duration: 5000,
      });
    }
  };

  const handleRecover = async () => {
    if (!recoveryPhrase) {
      toast({
        title: 'Error',
        description: 'Please enter your recovery phrase.',
        status: 'error',
        duration: 3000,
      });
      return;
    }

    try {
      await recoverIdentity({ type: 'phrase', data: recoveryPhrase });
      toast({
        title: 'Identity Recovered',
        description: 'Your identity has been recovered successfully.',
        status: 'success',
        duration: 5000,
      });
      setRecoveryPhrase('');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to recover identity. Please check your recovery phrase.',
        status: 'error',
        duration: 5000,
      });
    }
  };

  return (
    <VStack spacing={6} align="stretch" w="full" maxW="container.md" mx="auto">
      <Card>
        <CardHeader>
          <HStack spacing={4}>
            <Icon as={Shield} boxSize={6} />
            <Heading size="md">Identity Status</Heading>
            <Badge colorScheme={isAuthenticated ? 'green' : 'gray'}>
              {isAuthenticated ? 'Active' : 'Not Created'}
            </Badge>
          </HStack>
        </CardHeader>
        <CardBody>
          {did ? (
            <VStack align="stretch" spacing={4}>
              <Text fontWeight="bold">Your DID:</Text>
              <Box
                p={4}
                bg="gray.700"
                borderRadius="md"
                fontSize="sm"
                fontFamily="mono"
                wordBreak="break-all"
              >
                {did.id}
              </Box>
              <Text color="gray.400" fontSize="sm">
                Created: {did.created.toLocaleDateString()}
              </Text>
            </VStack>
          ) : (
            <Button
              leftIcon={<Icon as={Key} />}
              colorScheme="blue"
              onClick={handleCreateIdentity}
            >
              Create Identity
            </Button>
          )}
        </CardBody>
      </Card>

      {isAuthenticated && (
        <>
          <Card>
            <CardHeader>
              <HStack spacing={4}>
                <Icon as={Key} boxSize={6} />
                <Heading size="md">Backup Identity</Heading>
              </HStack>
            </CardHeader>
            <CardBody>
              <VStack spacing={4}>
                <FormControl>
                  <FormLabel>Backup Password</FormLabel>
                  <Input
                    type="password"
                    value={backupPassword}
                    onChange={(e) => setBackupPassword(e.target.value)}
                    placeholder="Enter a strong password"
                  />
                </FormControl>
                <Button
                  colorScheme="blue"
                  onClick={handleBackup}
                  isDisabled={!backupPassword}
                >
                  Create Backup
                </Button>
              </VStack>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <HStack spacing={4}>
                <Icon as={RefreshCw} boxSize={6} />
                <Heading size="md">Recover Identity</Heading>
              </HStack>
            </CardHeader>
            <CardBody>
              <VStack spacing={4}>
                <FormControl>
                  <FormLabel>Recovery Phrase</FormLabel>
                  <Input
                    value={recoveryPhrase}
                    onChange={(e) => setRecoveryPhrase(e.target.value)}
                    placeholder="Enter your recovery phrase"
                  />
                </FormControl>
                <Button
                  colorScheme="blue"
                  onClick={handleRecover}
                  isDisabled={!recoveryPhrase}
                >
                  Recover Identity
                </Button>
              </VStack>
            </CardBody>
          </Card>
        </>
      )}
    </VStack>
  );
};

export default IdentityManager;