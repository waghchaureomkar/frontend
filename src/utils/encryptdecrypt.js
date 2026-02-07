import crypto from "crypto";
import { envConfig } from "@/config";

/**
 * Encryption/Decryption Utilities
 * Author: Omkar Waghchaure
 */

const DEFAULT_KEY = envConfig.ENCDECKEY;

const encryptData = (data, key = DEFAULT_KEY, iv = DEFAULT_KEY) => {
  const cipher = crypto.createCipheriv("aes-128-cbc", key, iv);
  return cipher.update(data, "utf8", "base64") + cipher.final("base64");
};

const decryptData = (data, key = DEFAULT_KEY, iv = DEFAULT_KEY) => {
  const decipher = crypto.createDecipheriv("aes-128-cbc", key, iv);
  return decipher.update(data, "base64", "utf8") + decipher.final("utf8");
};

const encDecUtils = {
  encrypt(plainVal, key = DEFAULT_KEY) {
    return encryptData(plainVal, key, key);
  },

  decrypt(encValue, key = DEFAULT_KEY) {
    return decryptData(encValue, key, key);
  },
};

export default encDecUtils;
