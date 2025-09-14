import { Routes, Route } from 'react-router-dom';
import { Box, Spinner, Center, useDisclosure, useBreakpointValue, Heading } from '@chakra-ui/react';
import { Suspense, lazy, useEffect } from 'react';

// Lazy load pages for better performance
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Issue = lazy(() => import('./pages/Issue'));
const Verify = lazy(() => import('./pages/Verify'));
const Wallet = lazy(() => import('./pages/Wallet'));
const Demos = lazy(() => import('./pages/Demos'));
const Settings = lazy(() => import('./pages/Settings'));

import { AuthProvider } from './contexts/AuthContext';
import Sidebar from './components/shared/Sidebar';
import { HamburgerIcon } from '@chakra-ui/icons';

// Loading component
const LoadingScreen = () => (
  <Center h="100vh">
    <Spinner size="xl" color="purple.500" thickness="4px" />
  </Center>
);

function App() {
  const { isOpen, onToggle, onClose } = useDisclosure();
  const isMobile = useBreakpointValue({ base: true, lg: false });

  // Close sidebar when route changes on mobile
  useEffect(() => {
    if (isMobile) {
      onClose();
    }
  }, [window.location.pathname]);

  return (
    <AuthProvider>
      <Box display="flex" minH="100vh" position="relative" overflowX="hidden">
        <Sidebar isOpen={isOpen} onToggle={onToggle} />
        
        {/* Mobile header */}
        {isMobile && (
          <Box 
            position="fixed" 
            top={0} 
            left={0} 
            right={0} 
            bg="gray.900" 
            p={4} 
            zIndex="sticky"
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            borderBottom="1px"
            borderColor="whiteAlpha.200"
          >
            <HamburgerIcon 
              color="white" 
              w={6} 
              h={6} 
              onClick={onToggle} 
              cursor="pointer"
            />
            <Heading size="md" color="white">IdenTrust</Heading>
            <Box w={6} /> {/* Spacer for alignment */}
          </Box>
        )}

        <Box 
          flex={1} 
          ml={{ base: 0, lg: "280px" }} 
          mt={{ base: "70px", lg: 0 }}
          p={{ base: 4, md: 6, lg: 8 }}
          width={{ base: '100%', lg: 'calc(100% - 280px)' }}
          transition="all 0.3s ease"
          position="relative"
        >
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="/verify" element={<Verify />} />
              <Route path="/issue" element={<Issue />} />
              <Route path="/demos" element={<Demos />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Suspense>
        </Box>
      </Box>
    </AuthProvider>
  );
}

export default App;