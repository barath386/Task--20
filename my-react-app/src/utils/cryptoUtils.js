import CryptoJS from 'crypto-js';

// 🕵️ Environment Variable Fetching
// .env file-la REACT_APP_CRYPTO_SECRET nu irukura key-ah fetch pannum.
const SECRET_KEY = process.env.REACT_APP_CRYPTO_SECRET || "health-sync-secure-key-2026";

/**
 * 🛡️ ENCRYPT DATA (AES-256)
 * Patient names matrum sensitive data-ah 'Cipher Text'-ah mathum.
 * Ithu thaan Redux Store matrum Local Storage-la save aagum.
 */
export const encryptData = (text) => {
  if (!text) return "";
  try {
    // Trim used to avoid leading/trailing spaces in encryption
    return CryptoJS.AES.encrypt(text.trim(), SECRET_KEY).toString();
  } catch (error) {
    console.error("Encryption Error:", error);
    return "";
  }
};

/**
 * 🔓 DECRYPT DATA
 * Encrypted cipher text-ah thirumba readable format-la mathum.
 * Ithu UI-la display panra appo mattum call aagum.
 */
export const decryptData = (cipherText) => {
  if (!cipherText) return "";
  
  // 🛡️ Safety Check: AES Encrypted string eppovum 'U2FsdGVkX1' nu thaan start aagum.
  // Appadi illana athu plain text-ah irukka chance iruku.
  if (!cipherText.startsWith("U2FsdGVkX1")) return cipherText;

  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
    const originalText = bytes.toString(CryptoJS.enc.Utf8);
    
    // Decryption failed (maybe wrong key) na error trigger pannuvom
    if (!originalText) throw new Error("Invalid decryption");
    
    return originalText;
  } catch (error) {
    // Professional Note: DevTools-la decryption errors pathi warning kaatum
    console.warn("🛡️ Security Note: Data decryption failed or invalid format.");
    return "Confidential Data"; 
  }
};

/**
 * 🔍 SEARCH HASH (Intermediate Concept)
 * Direct-ah encrypted data-ah search panna mudiyaathu. 
 * Database or Filter logic-ku oru unique hash create panna ithu help pannum.
 */
export const generateSearchHash = (text) => {
  if (!text) return "";
  return CryptoJS.SHA256(text.trim().toLowerCase()).toString();
};