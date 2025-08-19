import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogOverlay,
} from "@chakra-ui/react";
import { useAlertContext } from "../context/alertContext";
import { useRef } from "react";

/**
 * This is a global component that uses context to display a global alert message.
 */
function Alert() {
  const { isOpen, type, message, onClose } = useAlertContext();
  const cancelRef = useRef();
  const isSuccess = type === "success"

  return (
    <AlertDialog
      isOpen={isOpen}
      leastDestructiveRef={cancelRef}
      onClose={onClose}
    >
      <AlertDialogOverlay>
        <AlertDialogContent py={4} backgroundColor={isSuccess ? '#81C784' : '#FF8A65'}>
          <AlertDialogHeader fontSize="lg" fontWeight="bold">
            {isSuccess ? 'All good!' : 'Oops!'}
          </AlertDialogHeader>
          <AlertDialogBody>{message}</AlertDialogBody>
        </AlertDialogContent>
      </AlertDialogOverlay>
    </AlertDialog>
  );
}

export default Alert;
/**
 * Responsive styles can be handled using Chakra UI's responsive props.
 * Example: px={[2, 4, 6]} sets padding-x for mobile, tablet, desktop.
 * You can also use maxW for responsive width.
 *
 * No extra code is needed here, but you can enhance AlertDialogContent:
 */

 // Example usage in AlertDialogContent:
 // <AlertDialogContent
 //   py={[2, 4]}
 //   px={[2, 4]}
 //   maxW={["90vw", "400px"]}
 //   backgroundColor={isSuccess ? '#81C784' : '#FF8A65'}
 // >

// No additional export or code is needed here.