import React, {useEffect} from "react";
import { useFormik } from "formik";
import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Select,
  Textarea,
  VStack,
} from "@chakra-ui/react";
import * as Yup from 'yup';
import FullScreenSection from "./FullScreenSection";
import useSubmit from "../hooks/useSubmit";
import {useAlertContext} from "../context/alertContext";

const ContactMeSection = () => {
  const {isLoading, response, submit} = useSubmit();
  const { onOpen } = useAlertContext();

  const formik = useFormik({
    initialValues: {
      firstName: "",
      email: "",
      type: "hireMe",
      comment: "",
    },
    onSubmit: (values) => {
      submit(values);
    },
    validationSchema: Yup.object({
      firstName: Yup.string().min(3, "Must be at least 3 characters").required("Required"),
      email: Yup.string().email("Invalid email").required("Required"),
      type: Yup.string().required("Required"),
      comment: Yup.string().min(25, "Must be at least 25 characters").required("Required"),
    }),
  });

  useEffect(() => {
    if (response) {
      onOpen(response.type, response.message);
      if (response.type === 'success') {
        formik.resetForm();
      }
    }
  }, [response]);

  return (
    <FullScreenSection
      isDarkBackground
      backgroundColor="#512DA8"
      py={[8, 12, 16]}
      spacing={[6, 8]}
      px={[4, 6, 8]}
    >
      <VStack 
        w="100%" 
        maxW={["100%", "600px", "800px", "1024px"]} 
        p={[4, 6, 8, 12]} 
        alignItems="flex-start"
        spacing={[6, 8]}
      >
        <Heading 
          as="h1" 
          id="contactme-section"
          fontSize={["2xl", "3xl", "4xl"]}
          textAlign={["center", "left"]}
          w="100%"
          transition="all 0.3s ease"
          _hover={{ transform: "translateY(-2px)" }}
        >
          Contact me
        </Heading>
        
        <Box 
          p={[4, 6, 8]} 
          rounded="xl" 
          w="100%" 
          bg="rgba(255, 255, 255, 0.05)"
          backdropFilter="blur(10px)"
          border="1px solid rgba(255, 255, 255, 0.1)"
          transition="all 0.3s ease"
          _hover={{
            bg: "rgba(255, 255, 255, 0.08)",
            transform: "translateY(-2px)",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3)"
          }}
        >
          <form onSubmit={formik.handleSubmit}>
            <VStack spacing={[4, 5, 6]}>
              <FormControl 
                isInvalid={formik.touched.firstName && formik.errors.firstName}
                transition="all 0.2s ease"
              >
                <FormLabel htmlFor="firstName" color="white" fontWeight="medium">
                  Name
                </FormLabel>
                <Input
                  id="firstName"
                  name="firstName"
                  {...formik.getFieldProps("firstName")}
                  bg="rgba(255, 255, 255, 0.1)"
                  border="1px solid rgba(255, 255, 255, 0.2)"
                  color="white"
                  _placeholder={{ color: "gray.400" }}
                  _hover={{ 
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    bg: "rgba(255, 255, 255, 0.15)"
                  }}
                  _focus={{ 
                    border: "2px solid teal.300",
                    bg: "rgba(255, 255, 255, 0.15)",
                    boxShadow: "0 0 0 1px teal.300"
                  }}
                  transition="all 0.2s ease"
                />
                <FormErrorMessage color="red.300">
                  {formik.errors.firstName}
                </FormErrorMessage>
              </FormControl>
              
              <FormControl 
                isInvalid={formik.touched.email && formik.errors.email}
              >
                <FormLabel htmlFor="email" color="white" fontWeight="medium">
                  Email Address
                </FormLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  {...formik.getFieldProps("email")}
                  bg="rgba(255, 255, 255, 0.1)"
                  border="1px solid rgba(255, 255, 255, 0.2)"
                  color="white"
                  _placeholder={{ color: "gray.400" }}
                  _hover={{ 
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    bg: "rgba(255, 255, 255, 0.15)"
                  }}
                  _focus={{ 
                    border: "2px solid teal.300",
                    bg: "rgba(255, 255, 255, 0.15)",
                    boxShadow: "0 0 0 1px teal.300"
                  }}
                  transition="all 0.2s ease"
                />
                <FormErrorMessage color="red.300">
                  {formik.errors.email}
                </FormErrorMessage>
              </FormControl>
              
              <FormControl>
                <FormLabel htmlFor="type" color="white" fontWeight="medium">
                  Type of enquiry
                </FormLabel>
                <Select 
                  id="type" 
                  name="type"
                  {...formik.getFieldProps("type")}
                  bg="rgba(255, 255, 255, 0.1)"
                  border="1px solid rgba(255, 255, 255, 0.2)"
                  color="white"
                  _hover={{ 
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    bg: "rgba(255, 255, 255, 0.15)"
                  }}
                  _focus={{ 
                    border: "2px solid teal.300",
                    bg: "rgba(255, 255, 255, 0.15)"
                  }}
                  transition="all 0.2s ease"
                >
                  <option value="hireMe" style={{color: 'black'}}>Freelance project proposal</option>
                  <option value="openSource" style={{color: 'black'}}>
                    Open source consultancy session
                  </option>
                  <option value="other" style={{color: 'black'}}>Other</option>
                </Select>
              </FormControl>
              
              <FormControl 
                isInvalid={formik.touched.comment && formik.errors.comment}
              >
                <FormLabel htmlFor="comment" color="white" fontWeight="medium">
                  Your message
                </FormLabel>
                <Textarea
                  id="comment"
                  name="comment"
                  height={[200, 220, 250]}
                  {...formik.getFieldProps("comment")}
                  bg="rgba(255, 255, 255, 0.1)"
                  border="1px solid rgba(255, 255, 255, 0.2)"
                  color="white"
                  _placeholder={{ color: "gray.400" }}
                  _hover={{ 
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    bg: "rgba(255, 255, 255, 0.15)"
                  }}
                  _focus={{ 
                    border: "2px solid teal.300",
                    bg: "rgba(255, 255, 255, 0.15)",
                    boxShadow: "0 0 0 1px teal.300"
                  }}
                  transition="all 0.2s ease"
                  resize="vertical"
                />
                <FormErrorMessage color="red.300">
                  {formik.errors.comment}
                </FormErrorMessage>
              </FormControl>
              
              <Button 
                type="submit" 
                colorScheme="purple" 
                width="full"
                size={["md", "lg"]}
                isLoading={isLoading}
                loadingText="Submitting..."
                transition="all 0.3s ease"
                _hover={{ 
                  transform: "translateY(-2px)",
                  boxShadow: "0 10px 20px rgba(0, 0, 0, 0.3)"
                }}
                _active={{
                  transform: "scale(0.98)"
                }}
              >
                Submit
              </Button>
            </VStack>
          </form>
        </Box>
      </VStack>
    </FullScreenSection>
  );
};

export default ContactMeSection;