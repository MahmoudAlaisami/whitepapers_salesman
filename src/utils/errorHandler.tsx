
const errorHandler = (response, navigate, message, logout = () => {}) => {
  if(response.success) return;

  const { message: responseMessage, errors } = response;

  const handleSessionExpired = () => {
    message.error("Session has expired! Please sign in again.");
    localStorage.removeItem("user");
    navigate("/login");
    console.log(".... errorHandler", responseMessage);
  };

  const handleMismatchedIds = () => {
    console.log(".... errorHandler", responseMessage);
    message.info(
      'You signed in on another device!\nIf you want to continue on this device, click "OK" and sign in again.'
    );
    localStorage.removeItem("user");
    navigate("/login");
    return logout();
  };

  const handleError = (defaultMessage) => {
    const errorMessage = errors?.[0]?.message || responseMessage || defaultMessage;
    message.error(errorMessage);
    console.log(".... errorHandler", responseMessage);
  };

  switch (responseMessage) {
    case "jwt expired":
      return handleSessionExpired();
    case "Ids don't match":
      return handleMismatchedIds();
    case "Invalid request":
    case "Not authorized":
      return handleError("Something went wrong. Please try again.");
    default:
      return handleError("Something went wrong. Please try again. If the issue persists, contact an admin.");
  }




  if (response.message === "jwt expired") {
    message.error("Session has expired please! Please sign in again");
    localStorage.removeItem("user");
    navigate("/login");
    return console.log(".... errorHandler", response.message);
  }
  if (response.message === "Ids don't match") {
    console.log(".... errorHandler", response.message);
    message.info(
      'You signed in on another device!\nIf you want to continue on this device, click "OK" and sign in again.',
    );
    localStorage.removeItem("user");
    navigate("/login");
    // @TODO: check logout logic
    return logout()
  }
  if (response.message === "Invalid request") {
    message.error(`Something went wrong please try again.\nError message: ${response?.errors[0]?.message}`)
    return console.log('.... errorHandler',response.message);
  }
  if (response.message === "Not authorized") {
    message.error(`Something went wrong please try again.\nError message: ${response?.errors[0]?.message}`)
    console.log('.... errorHandler',response.message);
    // @TODO: check logout logic
    return logout()
  }
  // default
  message.error(response.message? `${response.message}`:`Something went wrong please try again.\nIf the issue persist contact an admin.`)
  return console.log('.... errorHandler',response.message);
};

export default errorHandler;
