const cloudinary = require("cloudinary").v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Upload to Cloudinary
const uploadToCloudinary = async (path, folder) => {
  try {
    const data = await cloudinary.uploader.upload(path, {
      folder,
    });
    return { url: data.secure_url, public_id: data.public_id }; // Use secure_url for HTTPS
  } catch (error) {
    console.error("Error uploading to Cloudinary:", error);
    throw error; // Re-throw error for better error propagation
  }
};

// Remove from Cloudinary
const removeFromCloudinary = async (public_id) => {
  try {
    const result = await cloudinary.uploader.destroy(public_id);
    console.log("Cloudinary deletion result:", result);
    return result;
  } catch (error) {
    console.error("Error removing from Cloudinary:", error);
    throw error; // Re-throw error for better error propagation
  }
};

module.exports = { uploadToCloudinary, removeFromCloudinary };
