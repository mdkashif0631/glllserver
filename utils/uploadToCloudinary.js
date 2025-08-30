import cloudinary from './cloudinary.js';
import fs from 'fs';

export const uploadToCloudinary = async (filePath, folder = 'projects') => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
    });
    fs.unlinkSync(filePath); // delete local temp file
    return result.secure_url;
  } catch (error) {
    fs.unlinkSync(filePath);
    throw error;
  }
};
