import {
  Box,
  VStack,
  Text,
  Switch,
  HStack,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  Tooltip,
  Icon,
} from '@chakra-ui/react';
import { Lock, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { useState } from 'react';

const PrivacyControls = () => {
  const [offlineMode, setOfflineMode] = useState(false);
  const [autoHide, setAutoHide] = useState(true);
  const [privacyLevel, setPrivacyLevel] = useState(80);

  return (
    <Box className="glass-card" p={6}>
      <VStack spacing={6} align="stretch">
        <Text fontWeight="medium" fontSize="lg">Privacy Controls</Text>

        {/* Offline Mode Toggle */}
        <HStack justify="space-between">
          <VStack align="start" spacing={0}>
            <Text>Offline Mode</Text>
            <Text fontSize="xs" color="gray.400">
              Enable for air-gapped verification
            </Text>
          </VStack>
          <Switch
            isChecked={offlineMode}
            onChange={(e) => setOfflineMode(e.target.checked)}
            colorScheme="purple"
          />
        </HStack>

        {/* Auto-hide Sensitive Data */}
        <HStack justify="space-between">
          <VStack align="start" spacing={0}>
            <Text>Auto-hide Sensitive Data</Text>
            <Text fontSize="xs" color="gray.400">
              Automatically mask personal information
            </Text>
          </VStack>
          <Switch
            isChecked={autoHide}
            onChange={(e) => setAutoHide(e.target.checked)}
            colorScheme="purple"
          />
        </HStack>

        {/* Privacy Level Slider */}
        <Box>
          <Text mb={2}>Privacy Level</Text>
          <Slider
            value={privacyLevel}
            onChange={setPrivacyLevel}
            min={0}
            max={100}
            step={10}
          >
            <SliderTrack>
              <SliderFilledTrack bg="purple.500" />
            </SliderTrack>
            <Tooltip 
              label={`${privacyLevel}% Private`} 
              placement="top" 
              isOpen={true}
            >
              <SliderThumb boxSize={6}>
                <Icon 
                  as={privacyLevel > 50 ? Lock : Eye}
                  color={privacyLevel > 50 ? "purple.500" : "gray.500"}
                  boxSize={3}
                />
              </SliderThumb>
            </Tooltip>
          </Slider>
        </Box>

        {/* Privacy Indicators */}
        <VStack spacing={3} align="stretch">
          <HStack spacing={2} color={privacyLevel > 75 ? "green.400" : "gray.400"}>
            <Lock size={16} />
            <Text fontSize="sm">End-to-end encryption</Text>
          </HStack>
          
          <HStack spacing={2} color={privacyLevel > 50 ? "green.400" : "gray.400"}>
            <EyeOff size={16} />
            <Text fontSize="sm">Selective disclosure</Text>
          </HStack>
          
          <HStack spacing={2} color={privacyLevel > 25 ? "green.400" : "gray.400"}>
            <ShieldAlert size={16} />
            <Text fontSize="sm">Zero-knowledge proofs</Text>
          </HStack>
        </VStack>
      </VStack>
    </Box>
  );
};

export default PrivacyControls;