import { validateToken } from "../service/authentication.js";

// general purpose Middlware. Very IMP as it avoid repeatations of code.
const checkForAuthCookie = (cookieName) => {
  return (req, res, next) => {
    const cookieTokenValue = req.cookies[cookieName];
    if (!cookieTokenValue) {
      return next();
    }

    try {
      const userPayload = validateToken(cookieTokenValue);

      req.user = userPayload;
    } catch (error) {
      console.log("Error during initialize :", error.message);
    }

    return next(); // continue to send req to that route.
  };
};

export default checkForAuthCookie;
