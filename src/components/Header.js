import React, { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faMedium,
  faStackOverflow,
} from "@fortawesome/free-brands-svg-icons";
import { Box, HStack, IconButton, useBreakpointValue } from "@chakra-ui/react";

const socials = [
  {
    icon: faEnvelope,
    url: "mailto: hello@example.com",
  },
  {
    icon: faGithub,
    url: "https://github.com",
  },
  {
    icon: faLinkedin,
    url: "https://www.linkedin.com",
  },
  {
    icon: faMedium,
    url: "https://medium.com",
  },
  {
    icon: faStackOverflow,
    url: "https://stackoverflow.com",
  },
];

const Header = () => {
  const headerRef = useRef(null);
  const prevScrollY = useRef(0);
  
  // Responsive spacing and sizes
  const headerPadding = useBreakpointValue({ base: 4, md: 8, lg: 16 });
  const socialSize = useBreakpointValue({ base: "lg", md: "xl", lg: "2x" });
  const socialSpacing = useBreakpointValue({ base: 2, md: 3, lg: 4 });
  const navSpacing = useBreakpointValue({ base: 4, md: 6, lg: 8 });

  const handleClick = (anchor) => () => {
    const id = `${anchor}-section`;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (headerRef.current) {
        if (currentScrollY > prevScrollY.current && currentScrollY > 100) {
          headerRef.current.style.transform = "translateY(-100%)";
          headerRef.current.style.opacity = "0.95";
        } else {
          headerRef.current.style.transform = "translateY(0)";
          headerRef.current.style.opacity = "1";
        }
      }
      prevScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Box
      ref={headerRef}
      position="fixed"
      top={0}
      left={0}
      right={0}
      translateY={0}
      transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      backgroundColor="rgba(24, 24, 27, 0.95)"
      backdropFilter="blur(10px)"
      borderBottom="1px solid rgba(255, 255, 255, 0.1)"
      zIndex={1000}
    >
      <Box color="white" maxWidth="1280px" margin="0 auto">
        <HStack
          px={headerPadding}
          py={4}
          justifyContent="space-between"
          alignItems="center"
          flexWrap={["wrap", "nowrap"]}
          spacing={[2, 4]}
        >
          <nav>
            <HStack spacing={socialSpacing} flexWrap="wrap">
              {socials.map((social, index) => (
                <IconButton
                  key={index}
                  as="a"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={<FontAwesomeIcon icon={social.icon} />}
                  variant="ghost"
                  color="white"
                  size={["sm", "md"]}
                  transition="all 0.3s ease"
                  _hover={{
                    color: "teal.300",
                    transform: "translateY(-2px) scale(1.1)",
                    bg: "rgba(255, 255, 255, 0.1)"
                  }}
                  _active={{
                    transform: "scale(0.95)"
                  }}
                  aria-label={`Visit ${social.url}`}
                />
              ))}
            </HStack>
          </nav>
          
          <nav>
            <HStack spacing={navSpacing} flexWrap="wrap">
              <Box
                as="a"
                href="#projects-section"
                onClick={handleClick("projects")}
                px={[2, 3, 4]}
                py={2}
                borderRadius="md"
                transition="all 0.3s ease"
                cursor="pointer"
                fontSize={["sm", "md"]}
                fontWeight="medium"
                _hover={{
                  color: "teal.300",
                  bg: "rgba(255, 255, 255, 0.1)",
                  transform: "translateY(-1px)"
                }}
                _active={{
                  transform: "scale(0.98)"
                }}
              >
                Projects
              </Box>
              <Box
                as="a"
                href="#contactme-section"
                onClick={handleClick("contactme")}
                px={[2, 3, 4]}
                py={2}
                borderRadius="md"
                transition="all 0.3s ease"
                cursor="pointer"
                fontSize={["sm", "md"]}
                fontWeight="medium"
                _hover={{
                  color: "teal.300",
                  bg: "rgba(255, 255, 255, 0.1)",
                  transform: "translateY(-1px)"
                }}
                _active={{
                  transform: "scale(0.98)"
                }}
              >
                Contact Me
              </Box>
            </HStack>
          </nav>
        </HStack>
      </Box>
    </Box>
  );
};

export default Header;