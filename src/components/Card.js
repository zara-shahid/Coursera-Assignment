import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Box } from '@chakra-ui/react';
import { Link } from '@chakra-ui/react';
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  return (
    <VStack
      borderRadius="xl"
      overflow="hidden"
      spacing={0}
      align="start"
      bg="white"
      color="black"
      boxShadow="xl"
      transition="all 0.3s ease"
      _hover={{ 
        transform: "translateY(-8px) scale(1.02)", 
        boxShadow: "2xl",
        borderColor: "teal.300"
      }}
      // Responsive width and spacing
      w="100%"
      maxW={["100%", "350px", "400px"]}
      mx="auto"
    >
      <Image 
        src={imageSrc} 
        alt={title} 
        objectFit="cover" 
        width="100%" 
        height={["180px", "200px", "220px"]}
        transition="transform 0.3s ease"
        _hover={{ transform: "scale(1.05)" }}
      />
      <Box p={[4, 5, 6]} w="100%">
        <Heading 
          size={["sm", "md", "lg"]} 
          mb={[2, 3, 4]}
          transition="color 0.2s ease"
          _hover={{ color: "teal.600" }}
        >
          {title}
        </Heading>
        <Text 
          mb={[3, 4, 5]} 
          fontSize={["sm", "md"]}
          lineHeight="1.6"
          color="gray.600"
        >
          {description}
        </Text>
        <HStack 
          as={Link} 
          color="teal.500" 
          fontWeight="semibold" 
          href="#"
          spacing={2}
          transition="all 0.2s ease"
          _hover={{ 
            color: "teal.600", 
            transform: "translateX(5px)",
            textDecoration: "none"
          }}
        >
          <Text fontSize={["sm", "md"]}>Learn More</Text>
          <Box
            transition="transform 0.2s ease"
            _groupHover={{ transform: "translateX(3px)" }}
          >
            <FontAwesomeIcon icon={faArrowRight} size="sm" />
          </Box>
        </HStack>
      </Box>
    </VStack>
  );
};

export default Card;