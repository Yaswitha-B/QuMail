import axios from "axios";

const CRYPTO_SERVICE_URL = process.env.CRYPTO_SERVICE_URL || "http://localhost:7000";

export const encryptMessage = async (message) => {
  try {
    const res = await axios.post(`${CRYPTO_SERVICE_URL}/encrypt`, { message });
    return res.data.encrypted;
  } catch (error) {
    console.error("Error calling crypto service:", error.message);
    return null;
  }
};
