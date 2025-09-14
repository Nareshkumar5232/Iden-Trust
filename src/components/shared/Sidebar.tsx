import { Box, VStack, Icon, Text, HStack, Divider, Button, Tooltip, useToast, useBreakpointValue, Drawer, DrawerBody, DrawerOverlay, DrawerContent } from '@chakra-ui/react';
import { Home, Wallet, FileCheck, FileSignature, Layout, Settings, LogOut, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useRef } from 'react';

interface NavItemProps {
  icon: typeof Home;
  label: string;
  to: string;
  isActive?: boolean;
}

const NavItem = ({ icon, label, to, isActive, onClick }: NavItemProps & { onClick?: () => void }) => (
  <Link to={to} style={{ textDecoration: 'none' }} onClick={onClick}>
    <HStack
      py={3}
      px={4}
      spacing={4}
      borderRadius="md"
      transition="all 0.2s"
      bg={isActive ? 'whiteAlpha.100' : 'transparent'}
      color={isActive ? 'white' : 'whiteAlpha.700'}
      _hover={{ bg: 'whiteAlpha.200', color: 'white' }}
      _active={{ bg: 'whiteAlpha.300' }}
    >
      <Icon as={icon} boxSize={5} />
      <Text fontSize="md">{label}</Text>
    </HStack>
  </Link>
);

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar = ({ isOpen, onToggle }: SidebarProps) => {
  const location = useLocation();
  const { isAuthenticated, disconnect } = useAuth();
  const toast = useToast();
  const btnRef = useRef(null);
  const isMobile = useBreakpointValue({ base: true, lg: false });
  const toast = useToast();

  const handleDisconnect = async () => {
    try {
      await disconnect();
      toast({
        title: "Disconnected",
        description: "You have been logged out successfully",
        status: "success",
        duration: 3000,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to disconnect. Please try again.",
        status: "error",
        duration: 3000,
      });
    }
  };

  const navItems = [
    { icon: Home, label: 'Dashboard', path: '/' },
    { icon: Wallet, label: 'Wallet', path: '/wallet' },
    { icon: FileCheck, label: 'Verify', path: '/verify' },
    { icon: FileSignature, label: 'Issue', path: '/issue' },
    { icon: Layout, label: 'Demos', path: '/demos' },
    { icon: Settings, label: 'Settings', path: '/settings' }
  ];

  const isMobile = useBreakpointValue({ base: true, lg: false });
  const btnRef = useRef<HTMLButtonElement>(null);

  const sidebarContent = (
    <>
      <VStack h="full" spacing={6} align="stretch">
        {/* Logo/Brand */}
        <HStack spacing={3} px={4} mb={2} justify="space-between" alignItems="center">
          <HStack spacing={3}>
            <Icon as={Wallet} boxSize={6} />
            <Text fontSize="xl" fontWeight="bold">IdenTrust</Text>
          </HStack>
          {isMobile && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onToggle}
              _hover={{ bg: 'whiteAlpha.200' }}
              _active={{ bg: 'whiteAlpha.300' }}
            >
              <X size={20} />
            </Button>
          )}
        </HStack>

        <Divider borderColor="whiteAlpha.300" />

        {/* Navigation */}
        <VStack spacing={1} align="stretch" px={2}>
          {navItems.map((item) => (
            <NavItem
              key={item.path}
              icon={item.icon}
              label={item.label}
              to={item.path}
              isActive={location.pathname === item.path}
              onClick={isMobile ? onToggle : undefined}
            />
          ))}
        </VStack>

        <Box flexGrow={1} />

        {/* Bottom Section */}
        <VStack spacing={1} align="stretch" px={2}>
          <Divider borderColor="whiteAlpha.300" />
          <Button
            variant="ghost"
            justifyContent="flex-start"
            color="whiteAlpha.700"
            _hover={{ bg: 'whiteAlpha.200', color: 'white' }}
            leftIcon={<LogOut size={18} />}
            onClick={handleDisconnect}
            size="lg"
            height="auto"
            py={3}
            px={4}
          >
            Logout
          </Button>
        </VStack>
      </VStack>
    </>
  );

  if (isMobile) {
    return (
      <Drawer
        isOpen={isOpen}
        placement="left"
        onClose={onToggle}
        finalFocusRef={btnRef}
        size="xs"
      >
        <DrawerOverlay />
        <DrawerContent bg="gray.900" color="white">
          <DrawerBody p={0}>
            {sidebarContent}
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Box
      className="glass-sidebar"
      position="fixed"
      left={0}
      top={0}
      bottom={0}
      w="280px"
      py={6}
      px={3}
      overflowY="auto"
      display={{ base: 'none', lg: 'block' }}
      bg="gray.900"
      borderRight="1px"
      borderColor="whiteAlpha.200"
      css={{
        '&::-webkit-scrollbar': {
          width: '4px',
        },
        '&::-webkit-scrollbar-track': {
          width: '6px',
          background: 'transparent'
        },
        '&::-webkit-scrollbar-thumb': {
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '24px',
        },
      }}
    >
      <VStack h="full" spacing={8} align="stretch">
        {/* Logo/Brand */}
        <HStack spacing={3} px={4} mb={2}>
          <Icon as={Wallet} boxSize={6} />
          <Text fontSize="xl" fontWeight="bold">IdenTrust</Text>
        </HStack>

        <Divider borderColor="whiteAlpha.300" />

        {/* Navigation */}
        <VStack spacing={1} align="stretch">
          {navItems.map((item) => (
            <NavItem
              key={item.path}
              icon={item.icon}
              label={item.label}
              to={item.path}
              isActive={location.pathname === item.path}
            />
          ))}
        </VStack>

        <Box flex={1} />

        {/* Logout Button */}
        {isAuthenticated && (
          <Box px={2}>
            <Tooltip label="Disconnect wallet">
              <Button
                variant="ghost"
                color="whiteAlpha.700"
                leftIcon={<Icon as={LogOut} />}
                justifyContent="start"
                w="full"
                onClick={handleDisconnect}
                _hover={{ bg: 'whiteAlpha.200', color: 'white' }}
              >
                Disconnect
              </Button>
            </Tooltip>
          </Box>
        )}
      </VStack>
    </Box>
  );
};

export default Sidebar;
