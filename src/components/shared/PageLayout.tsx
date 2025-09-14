import { Box, Heading, Text, useDisclosure, useBreakpointValue } from '@chakra-ui/react';
import type { ReactNode } from 'react';
import { useEffect } from 'react';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';

interface PageLayoutProps {
  children: ReactNode;
  title: string;
  description?: string;
}

const PageLayout = ({ children, title, description }: PageLayoutProps) => {
  const { isOpen, onToggle, onClose } = useDisclosure();
  const isMobile = useBreakpointValue({ base: true, lg: false });

  // Close sidebar when route changes on mobile
  useEffect(() => {
    if (isMobile) {
      onClose();
    }
  }, [window.location.pathname]);

  return (
    <Box display="flex" minH="100vh" overflow="hidden" position="relative">
      <MobileNav onToggleSidebar={onToggle} />
      <Sidebar isOpen={isOpen} onToggle={onToggle} />
      
      <Box 
        flex={1} 
        overflowY="auto" 
        ml={{ base: 0, lg: '280px' }}
        width={{ base: '100%', lg: 'calc(100% - 280px)' }}
        transition="margin 0.3s ease"
        pt={{ base: '60px', lg: 0 }}
      >
        <Box 
          py={{ base: 4, md: 6 }} 
          px={{ base: 4, md: 6, lg: 8 }}
          maxW="container.xl"
          mx="auto"
        >
          <Box mb={6}>
            <Heading size="lg" color="white">{title}</Heading>
            {description && (
              <Text color="whiteAlpha.700" mt={2}>
                {description}
              </Text>
            )}
          </Box>
          <Box>
            {children}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default PageLayout;