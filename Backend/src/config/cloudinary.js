import { v2 as cloudinary } from 'cloudinary';

export const isCloudinaryConfigured = () => {
  return Boolean(
    process.env.CLOUDINARY_URL ||
      (process.env.CLOUDINARY_CLOUD_NAME &&
        process.env.CLOUDINARY_API_KEY &&
        process.env.CLOUDINARY_API_SECRET)
  );
};

export const configureCloudinary = () => {
  if (!isCloudinaryConfigured()) return false;
  if (!process.env.CLOUDINARY_URL) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });
  } else {
    cloudinary.config({ secure: true });
  }
  return true;
};

export const uploadBufferToCloudinary = (buffer, folder = 'my-portfolio') => {
  configureCloudinary();
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
};

export const uploadFileToCloudinary = async (filePath, folder = 'my-portfolio/seed', publicId) => {
  configureCloudinary();
  return cloudinary.uploader.upload(filePath, {
    folder,
    public_id: publicId,
    overwrite: false,
    unique_filename: false,
    resource_type: 'image',
  });
};
