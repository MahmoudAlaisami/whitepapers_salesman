
const errorHandler = (response, navigate, message, logout = () => {}) => {
  if(response.success) return;

  const { message: responseMessage, errors } = response;

  const handleSessionExpired = () => {
    message.error("Session has expired! Please sign in again.");
    localStorage.removeItem("whitepapersSalesman");
    navigate("/login");
    console.log(".... errorHandler", responseMessage);
  };

  const handleMismatchedIds = () => {
    console.log(".... errorHandler", responseMessage);
    message.info(
      'You signed in on another device!\nIf you want to continue on this device, click "OK" and sign in again.'
    );
    localStorage.removeItem("whitepapersSalesman");
    navigate("/login");
    return logout();
  };

  const handleError = (defaultMessage) => {
    console.log('.... errorHandlererrorHandler',);
    const errorMessage = errors?.[0]?.message || responseMessage || defaultMessage;
    message.error(errorMessage);
    console.log(".... errorHandler", responseMessage);
  };

  switch (responseMessage) {
    case "jwt expired":
      return handleSessionExpired();
    case "Ids don't match":
      return handleMismatchedIds();
    case "Invalid request": return console.log('.... Something',);
    case "Not authorized":
      return handleError("Something went wrong. Please try again.");
    default:
      return handleError("Something went wrong. Please try again. If the issue persists, contact an admin.");
  }
};

export default errorHandler;
