import { Box, Heading, Text, VStack, HStack, Divider, Switch, FormControl, FormLabel, Input, Button, useToast, Avatar, IconButton, Tooltip, SimpleGrid } from '@chakra-ui/react';
import { Check, Download, Key, User, Shield, Globe, LogOut } from 'lucide-react';
import { useState } from 'react';
import PageLayout from '../components/shared/PageLayout';

const Settings = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    security: true,
    newsletter: false
  });
  
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    company: 'Acme Inc',
    role: 'Administrator'
  });
  
  const toast = useToast();

  const handleSave = () => {
    toast({
      title: 'Settings saved',
      description: 'Your settings have been updated successfully.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <PageLayout
      title="Settings"
      description="Manage your account preferences and security settings"
    >
      <VStack spacing={8} align="stretch">
        {/* Profile Section */}
        <Box>
          <HStack justify="space-between" mb={6}>
            <Heading size="md" color="white">Profile</Heading>
            <Button 
              leftIcon={<Check size={18} />} 
              colorScheme="blue" 
              size="sm" 
              onClick={handleSave}
              bg="blue.500"
              _hover={{ bg: 'blue.600' }}
            >
              Save Changes
            </Button>
          </HStack>
          
          <Box bg="whiteAlpha.100" p={6} borderRadius="lg" boxShadow="sm" borderWidth="1px" borderColor="whiteAlpha.200">
            <HStack spacing={6} mb={8}>
              <Box position="relative">
                <Avatar size="xl" name={profile.name} src="" />
                <Tooltip label="Change avatar">
                  <IconButton
                    aria-label="Change avatar"
                    icon={<User size={16} />}
                    size="sm"
                    position="absolute"
                    bottom={0}
                    right={0}
                    borderRadius="full"
                    colorScheme="blue"
                  />
                </Tooltip>
              </Box>
              <Box>
                <Text fontWeight="medium" fontSize="lg" color="white">{profile.name}</Text>
                <Text color="whiteAlpha.700">{profile.role}</Text>
                <Text fontSize="sm" color="blue.300" mt={1}>
                  {profile.email}
                </Text>
              </Box>
            </HStack>
            
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
              <FormControl>
                <FormLabel color="whiteAlpha.800">Full Name</FormLabel>
                <Input 
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  placeholder="Your full name"
                />
              </FormControl>
              <FormControl>
                <FormLabel color="whiteAlpha.800">Email</FormLabel>
                <Input 
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  placeholder="your.email@example.com"
                />
              </FormControl>
              <FormControl>
                <FormLabel color="whiteAlpha.800">Company</FormLabel>
                <Input 
                  value={profile.company}
                  onChange={(e) => setProfile({...profile, company: e.target.value})}
                  placeholder="Company name"
                />
              </FormControl>
              <FormControl>
                <FormLabel color="whiteAlpha.800">Role</FormLabel>
                <Input 
                  value={profile.role}
                  onChange={(e) => setProfile({...profile, role: e.target.value})}
                  placeholder="Your role"
                />
              </FormControl>
            </SimpleGrid>
          </Box>
        </Box>
        
        {/* Notifications */}
        <Box>
          <Heading size="md" mb={6} color="whiteAlpha.900">Notifications</Heading>
          <Box bg="whiteAlpha.100" p={6} borderRadius="lg" boxShadow="sm" borderWidth="1px" borderColor="whiteAlpha.200">
            <VStack spacing={4} align="stretch">
              <HStack justify="space-between">
                <Box>
                  <Text fontWeight="medium" color="whiteAlpha.900">Email notifications</Text>
                  <Text color="whiteAlpha.600" fontSize="sm">Receive email notifications</Text>
                </Box>
                <Switch 
                  isChecked={notifications.email} 
                  onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                  colorScheme="blue"
                />
              </HStack>
              <Divider />
              <HStack justify="space-between">
                <Box>
                  <Text fontWeight="medium" color="whiteAlpha.900">Push notifications</Text>
                  <Text color="whiteAlpha.600" fontSize="sm">Receive push notifications</Text>
                </Box>
                <Switch 
                  isChecked={notifications.push} 
                  onChange={(e) => setNotifications({...notifications, push: e.target.checked})}
                  colorScheme="blue"
                />
              </HStack>
              <Divider />
              <HStack justify="space-between">
                <Box>
                  <Text fontWeight="medium" color="whiteAlpha.900">Security alerts</Text>
                  <Text color="whiteAlpha.600" fontSize="sm">Receive security notifications</Text>
                </Box>
                <Switch 
                  isChecked={notifications.security} 
                  onChange={(e) => setNotifications({...notifications, security: e.target.checked})}
                  colorScheme="blue"
                />
              </HStack>
              <Divider />
              <HStack justify="space-between">
                <Box>
                  <Text fontWeight="medium" color="whiteAlpha.900">Newsletter</Text>
                  <Text color="whiteAlpha.600" fontSize="sm">Receive our monthly newsletter</Text>
                </Box>
                <Switch 
                  isChecked={notifications.newsletter} 
                  onChange={(e) => setNotifications({...notifications, newsletter: e.target.checked})}
                  colorScheme="blue"
                />
              </HStack>
            </VStack>
          </Box>
        </Box>
        
        {/* Security */}
        <Box>
          <Heading size="md" mb={6} color="whiteAlpha.900">Security</Heading>
          <Box bg="whiteAlpha.100" p={6} borderRadius="lg" boxShadow="sm" borderWidth="1px" borderColor="whiteAlpha.200">
            <VStack spacing={6} align="stretch">
              <HStack justify="space-between">
                <HStack spacing={4}>
                  <Box p={3} bg="blue.900" borderRadius="full" display="inline-flex">
                    <Key size={20} color="#63b3ed" />
                  </Box>
                  <Box>
                    <Text fontWeight="medium" color="whiteAlpha.900">Change Password</Text>
                    <Text color="whiteAlpha.600" fontSize="sm">Last changed 3 months ago</Text>
                  </Box>
                </HStack>
                <Button variant="outline" size="sm">Change</Button>
              </HStack>
              
              <HStack justify="space-between">
                <HStack spacing={4}>
                  <Box p={2} bg="blue.900" borderRadius="md">
                    <Shield size={20} color="#63b3ed" />
                  </Box>
                  <Box>
                    <Text fontWeight="medium" color="whiteAlpha.900">Two-Factor Authentication</Text>
                    <Text color="whiteAlpha.600" fontSize="sm">Add an extra layer of security</Text>
                  </Box>
                </HStack>
                <Button variant="outline" size="sm">Enable</Button>
              </HStack>
              
              <HStack justify="space-between">
                <HStack spacing={4}>
                  <Box p={2} bg="blue.900" borderRadius="md">
                    <Globe size={20} color="#63b3ed" />
                  </Box>
                  <Box>
                    <Text fontWeight="medium" color="whiteAlpha.900">Active Sessions</Text>
                    <Text color="whiteAlpha.600" fontSize="sm">Manage your active sessions</Text>
                  </Box>
                </HStack>
                <Button variant="outline" size="sm">View All</Button>
              </HStack>
            </VStack>
          </Box>
        </Box>
        
        {/* Danger Zone */}
        <Box>
          <Heading size="md" mb={6} color="red.400">Danger Zone</Heading>
          <Box border="1px" borderColor="red.900" p={6} borderRadius="lg" bg="red.900" bgGradient="linear(to-b, red.900, blackAlpha.800)">
            <VStack spacing={4} align="stretch">
              <HStack justify="space-between">
                <Box>
                  <Text fontWeight="medium" color="whiteAlpha.900">Delete Account</Text>
                  <Text color="red.200" fontSize="sm">Permanently delete your account and all associated data</Text>
                </Box>
                <Button colorScheme="red" variant="outline" size="sm">Delete Account</Button>
              </HStack>
              
              <HStack justify="space-between">
                <Box>
                  <Text fontWeight="medium" color="whiteAlpha.900">Export Data</Text>
                  <Text color="whiteAlpha.600" fontSize="sm">Download all your data in a portable format</Text>
                </Box>
                <Button leftIcon={<Download size={16} />} variant="outline" size="sm">Export Data</Button>
              </HStack>
              
              <HStack justify="space-between">
                <Box>
                  <Text fontWeight="medium" color="whiteAlpha.900">Logout</Text>
                  <Text color="whiteAlpha.600" fontSize="sm">Sign out from all devices</Text>
                </Box>
                <Button leftIcon={<LogOut size={16} />} colorScheme="blue" variant="outline" size="sm">Logout</Button>
              </HStack>
            </VStack>
          </Box>
        </Box>
      </VStack>
    </PageLayout>
  );
};

export default Settings;
