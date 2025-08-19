import * as React from "react";
import { VStack } from "@chakra-ui/react";

/**
 * Illustrates the use of children prop and spread operator
 */
const FullScreenSection = ({ children, isDarkBackground, ...boxProps }) => {
  return (
    <VStack
      backgroundColor={boxProps.backgroundColor}
      color={isDarkBackground ? "white" : "black"}
      position="relative"
      overflow="hidden"
    >
      <VStack 
        maxWidth={["100%", "100%", "1280px", "1400px"]} 
        minHeight={["auto", "100vh"]}
        w="100%"
        px={[4, 6, 8]}
        py={[8, 12, 16]}
        {...boxProps}
      >
        {children}
      </VStack>
    </VStack>
  );
};

export default FullScreenSection;