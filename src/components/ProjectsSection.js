import React from "react";
import FullScreenSection from "./FullScreenSection";
import { Box, Heading } from "@chakra-ui/react";
import Card from "./Card";

const projects = [
  {
    title: "React Space",
    description:
      "Handy tool belt to create amazing AR components in a React app, with redux integration via middleware",
    getImageSrc: () => require("../images/photo1.jpg"),
  },
  {
    title: "React Infinite Scroll",
    description:
      "A scrollable bottom sheet with virtualisation support, native animations at 60 FPS and fully implemented in JS land",
    getImageSrc: () => require("../images/photo2.jpg"),
  },
  {
    title: "Photo Gallery",
    description:
      "A One-stop shop for photographers to share and monetize their photos, allowing them to have a second source of income",
    getImageSrc: () => require("../images/photo3.jpg"),
  },
  {
    title: "Event planner",
    description:
      "A mobile application for leisure seekers to discover unique events and activities in their city with a few taps",
    getImageSrc: () => require("../images/photo4.jpg"),
  },
];

const ProjectsSection = () => {
  return (
    <FullScreenSection
      backgroundColor="#14532d"
      isDarkBackground
      p={[4, 6, 8]}
      alignItems="flex-start"
      spacing={[6, 8, 10]}
    >
      <Heading 
        as="h1" 
        id="projects-section"
        fontSize={["2xl", "3xl", "4xl"]}
        textAlign={["center", "left"]}
        mb={[4, 6, 8]}
        transition="all 0.3s ease"
        _hover={{ transform: "translateY(-2px)" }}
      >
        Featured Projects
      </Heading>
      <Box
        display="grid"
        // Responsive grid: 1 column on mobile, 2 on tablet+
        gridTemplateColumns={[
          "1fr", 
          "repeat(2, 1fr)", 
          "repeat(2, 1fr)"
        ]}
        gap={[4, 6, 8]}
        w="100%"
        maxW="1200px"
        mx="auto"
      >
        {projects.map((project, index) => (
          <Box
            key={project.title}
            // Staggered animation delay for each card
            style={{
              animation: `slideInUp 0.6s ease forwards ${index * 0.1}s`,
              opacity: 0,
              transform: 'translateY(30px)'
            }}
          >
            <Card
              title={project.title}
              description={project.description}
              imageSrc={project.getImageSrc()}
            />
          </Box>
        ))}
      </Box>
      
      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes slideInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </FullScreenSection>
  );
};

export default ProjectsSection;