import { Box, IconButton, useBreakpointValue } from '@chakra-ui/react';
import { Menu } from 'lucide-react';


interface MobileNavProps {
  onToggleSidebar: () => void;
}

const MobileNav = ({ onToggleSidebar }: MobileNavProps) => {
  const isMobile = useBreakpointValue({ base: true, lg: false });

  if (!isMobile) return null;

  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      right={0}
      height="60px"
      bg="gray.800"
      zIndex={10}
      display="flex"
      alignItems="center"
      px={4}
      borderBottom="1px"
      borderColor="gray.700"
    >
      <IconButton
        aria-label="Toggle navigation"
        icon={<Menu size={24} />}
        variant="ghost"
        color="white"
        onClick={onToggleSidebar}
        _hover={{ bg: 'whiteAlpha.100' }}
      />
    </Box>
  );
};

export default MobileNav;