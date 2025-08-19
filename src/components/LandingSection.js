import React from "react";
import { Avatar, Heading, VStack, Box } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";

const greeting = "Hello, I am Pete!";
const bio1 = "A frontend developer";
const bio2 = "specialised in React";

const LandingSection = () => (
  <FullScreenSection
    justifyContent="center"
    alignItems="center"
    isDarkBackground
    backgroundColor="#2A4365"
    px={[4, 6, 8]}
    py={[8, 12, 16]}
  >
    <VStack spacing={[4, 6, 8]} textAlign="center" maxW="800px">
      <Box
        transition="all 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
        _hover={{ transform: "scale(1.05)" }}
        style={{
          animation: "fadeInScale 1s ease-out"
        }}
      >
        <Avatar 
          src="https://i.pravatar.cc/150?img=7" 
          size={["xl", "2xl", "2xl"]} 
          name="Pete"
          border="4px solid rgba(255, 255, 255, 0.2)"
          transition="all 0.3s ease"
          _hover={{
            border: "4px solid teal.300",
            boxShadow: "0 0 30px rgba(56, 178, 172, 0.3)"
          }}
        />
      </Box>
      
      <VStack spacing={[2, 3, 4]}>
        <Box
          style={{
            animation: "slideInUp 0.8s ease-out 0.2s both"
          }}
        >
          <Heading 
            as="h1" 
            size={["lg", "xl", "2xl"]}
            bgGradient="linear(to-r, white, teal.200)"
            bgClip="text"
            transition="all 0.3s ease"
            _hover={{ transform: "translateY(-2px)" }}
          >
            {greeting}
          </Heading>
        </Box>
        
        <Box
          style={{
            animation: "slideInUp 0.8s ease-out 0.4s both"
          }}
        >
          <Heading 
            as="h2" 
            size={["md", "lg", "xl"]}
            color="gray.200"
            fontWeight="medium"
            transition="all 0.3s ease"
            _hover={{ 
              color: "teal.200",
              transform: "translateY(-1px)"
            }}
          >
            {bio1}
          </Heading>
        </Box>
        
        <Box
          style={{
            animation: "slideInUp 0.8s ease-out 0.6s both"
          }}
        >
          <Heading 
            as="h3" 
            size={["md", "lg", "xl"]}
            color="gray.300"
            fontWeight="normal"
            transition="all 0.3s ease"
            _hover={{ 
              color: "teal.200",
              transform: "translateY(-1px)"
            }}
          >
            {bio2}
          </Heading>
        </Box>
      </VStack>
      
      {/* Floating elements for visual interest */}
      <Box
        position="absolute"
        top="20%"
        left="10%"
        w="100px"
        h="100px"
        bg="rgba(56, 178, 172, 0.1)"
        borderRadius="50%"
        style={{
          animation: "float 6s ease-in-out infinite"
        }}
        display={["none", "block"]}
      />
      
      <Box
        position="absolute"
        bottom="20%"
        right="10%"
        w="80px"
        h="80px"
        bg="rgba(56, 178, 172, 0.08)"
        borderRadius="50%"
        style={{
          animation: "float 8s ease-in-out infinite 2s"
        }}
        display={["none", "block"]}
      />
    </VStack>
    
    {/* CSS animations */}
    <style jsx>{`
      @keyframes fadeInScale {
        from {
          opacity: 0;
          transform: scale(0.8);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }
      
      @keyframes slideInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes float {
        0%, 100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-20px);
        }
      }
    `}</style>
  </FullScreenSection>
);

export default LandingSection;