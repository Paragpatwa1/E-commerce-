import bcrypt from 'bcryptjs';

/**
 * Hashes a password using bcrypt.
 
**/
export const hashPassword = async (password) => {
  try {
    const salt = await bcrypt.genSalt(10); // Generate a salt with 10 rounds
    const hashedPassword = await bcrypt.hash(password, salt); // Hash the password with the salt
    return hashedPassword; // Return the hashed password
  } catch (error) {
    console.error("Error hashing password:", error);
    throw new Error("Hashing failed");
  }
};

export const comparePassword = async (password, hashedPassword) => {
  try {
    const isMatch = await bcrypt.compare(password, hashedPassword); // Compare the plain password with the hashed password
    return isMatch; // Return true if they match, false otherwise
  } catch (error) {
    console.error("Error comparing password:", error);
    throw new Error("Comparison failed");
  }
}