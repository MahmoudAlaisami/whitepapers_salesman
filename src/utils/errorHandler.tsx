import { message } from "antd";



const errorHandler = (response, navigate, logout = () => {}) => {
  if(response.success) return;
  if (response.message === "jwt expired") {
    alert("Session has expired please! Please sign in again");
    localStorage.removeItem("user");
    navigate("/login");
    return console.log(".... errorHandler", response.message);
  }
  else if (response.message === "Ids don't match") {
    alert(
      'You signed in on another device!\nIf you want to continue on this device, click "OK" and sign in again.',
    );
    localStorage.removeItem("user");
    navigate("/login");
    console.log(".... errorHandler", response.message);
    // @TODO: check logout logic
    return logout()
  }
  else if (response.message === "Invalid request") {
    alert(`Something went wrong please try again.\nError message: ${response?.errors[0]?.message}`)
    return console.log('.... errorHandler',response.message);
  }
  else if (response.message === "Not authorized") {
    alert(`Something went wrong please try again.\nError message: ${response?.errors[0]?.message}`)
    console.log('.... errorHandler',response.message);
    // @TODO: check logout logic
    return logout()
  }
  else {
    alert(`Something went wrong please try again.\nIf the issue persist contact an admin.`)
    return console.log('.... errorHandler',response.message);
  }
};

export default errorHandler;
