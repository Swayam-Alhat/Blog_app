import JWT from "jsonwebtoken";

const secretKey = "&waM29";

export const createToken = (user) => {
  const payload = {
    _id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    profileImageURL: user.profileImageURL,
  };

  const token = JWT.sign(payload, secretKey);
  return token;
};

export const validateToken = (token) => {
  const payload = JWT.verify(token, secretKey);
  return payload;
};
