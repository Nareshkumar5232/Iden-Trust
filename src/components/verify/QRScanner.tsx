import { useEffect, useRef } from 'react';
import { Box, Text, Center } from '@chakra-ui/react';
import { Html5QrcodeScanner } from 'html5-qrcode';

interface QRScannerProps {
  onResult: (result: string) => void;
  onError: (error: Error) => void;
}

const QRScanner = ({ onResult, onError }: QRScannerProps) => {
  const qrRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!qrRef.current) return;

    const qrScanner = new Html5QrcodeScanner(
      qrRef.current.id,
      {
        fps: 10,
        qrbox: 250,
        rememberLastUsedCamera: true
      },
      false
    );

    qrScanner.render(
      (decodedText: string) => {
        onResult(decodedText);
        qrScanner.clear();
      },
      (errorMessage: string) => {
        onError(new Error(errorMessage));
      }
    );

    return () => {
      qrScanner.clear();
    };
  }, [onResult, onError]);

  return (
    <Box
      position="relative"
      bg="black"
      borderRadius="lg"
      overflow="hidden"
      h="400px"
    >
      <Box 
        ref={qrRef} 
        id="qr-reader" 
        sx={{
          "& video": {
            width: "100%",
            height: "100%",
            objectFit: "cover"
          },
          "& img": {
            display: "none"  // Hide the default scan region image
          },
          // Style the file input
          "& input[type='file']": {
            color: "white",
            p: 2,
            border: "1px solid",
            borderColor: "whiteAlpha.300",
            borderRadius: "md",
            width: "auto",
            my: 2
          },
          // Style the select camera dropdown
          "& select": {
            bg: "whiteAlpha.200",
            color: "white",
            border: "1px solid",
            borderColor: "whiteAlpha.300",
            borderRadius: "md",
            p: 2,
            my: 2,
            _hover: {
              borderColor: "whiteAlpha.400"
            }
          },
          // Style any buttons
          "& button": {
            bg: "whiteAlpha.200",
            color: "white",
            border: "none",
            borderRadius: "md",
            px: 4,
            py: 2,
            my: 2,
            cursor: "pointer",
            _hover: {
              bg: "whiteAlpha.300"
            }
          }
        }}
      />
      
      <Center
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        pointerEvents="none"
      >
        <Box
          border="2px solid"
          borderColor="purple.500"
          w="200px"
          h="200px"
          position="relative"
        >
          {/* Corner markers */}
          <Box position="absolute" top={0} left={0} w="20px" h="2px" bg="purple.500" />
          <Box position="absolute" top={0} left={0} w="2px" h="20px" bg="purple.500" />
          
          <Box position="absolute" top={0} right={0} w="20px" h="2px" bg="purple.500" />
          <Box position="absolute" top={0} right={0} w="2px" h="20px" bg="purple.500" />
          
          <Box position="absolute" bottom={0} left={0} w="20px" h="2px" bg="purple.500" />
          <Box position="absolute" bottom={0} left={0} w="2px" h="20px" bg="purple.500" />
          
          <Box position="absolute" bottom={0} right={0} w="20px" h="2px" bg="purple.500" />
          <Box position="absolute" bottom={0} right={0} w="2px" h="20px" bg="purple.500" />
        </Box>
      </Center>

      <Text
        position="absolute"
        bottom={4}
        left={0}
        right={0}
        textAlign="center"
        color="white"
        fontSize="sm"
      >
        Position the QR code within the frame
      </Text>
    </Box>
  );
};

export default QRScanner;