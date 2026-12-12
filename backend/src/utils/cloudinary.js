
// import { v2 as cloudinary } from "cloudinary";
// import fs from "fs/promises";

// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_CLOUD_KEY,
//   api_secret: process.env.CLOUDINARY_CLOUD_SECRET,
// });

// const uploadOnCloudinary = async (localFilePath) => {
//   try {
//     console.log("Local file path in utils:", localFilePath);

//     if (!localFilePath) return null;

//     console.log("Cloudinary upload successful:", response);

//     // Delete local file after successful upload
//     await fs.unlink(localFilePath);

//     console.log("Local file deleted successfully");

//     return response;

//   } catch (error) {
//     console.log("Cloudinary upload failed:", error.message);

//     // Log complete error
//     console.log("Full error:", error);

//     return null;
//   }
// };

// export { uploadOnCloudinary };




// import { v2 as cloudinary } from "cloudinary";
// import fs from "fs/promises";

// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_CLOUD_KEY,
//   api_secret: process.env.CLOUDINARY_CLOUD_SECRET,
// });

// const uploadOnCloudinary = async (localFilePath) => {
//   try {
//     console.log("Local file path:", localFilePath);

//     if (!localFilePath) return null;

//     // Upload file to Cloudinary
//     const response = await cloudinary.uploader.upload(
//       localFilePath,
//       {
//         resource_type: "auto",
//         timeout: 120000,
//       }
//     );

//     console.log("Cloudinary upload successful!");
//     console.log("Secure URL:", response.secure_url);
//     console.log("Public ID:", response.public_id);

//     // Delete local file after successful upload
//     await fs.unlink(localFilePath);

//     console.log("Local file deleted successfully");

//     return response;

//   } catch (error) {
//     console.log("Cloudinary upload failed:", error.message);
//     console.log("Full error:", error);

//     // Delete local file if upload fails
//     try {
//       await fs.unlink(localFilePath);
//       console.log("Temporary local file deleted");
//     } catch (unlinkError) {
//       console.log("File deletion error:", unlinkError.message);
//     }

//     return null;
//   }
// };

// export { uploadOnCloudinary };




import { v2 as cloudinary } from "cloudinary";
import fs from "fs/promises";
import path from "path";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_CLOUD_KEY,
  api_secret: process.env.CLOUDINARY_CLOUD_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;

    // // Check local file
    const absolutePath = path.resolve(localFilePath);
    // const fileStats = await fs.stat(absolutePath);

    // console.log("File exists:", fileStats.isFile());
    // console.log("File size:", fileStats.size);
    // console.log("Absolute path:", absolutePath);

    // Upload to Cloudinary
    const response = await cloudinary.uploader.upload(
      localFilePath,
      {
        resource_type: "auto",
        timeout: 120000,
      }
    );

    // console.log("Upload successful!");
    // console.log("Cloudinary URL:", response.secure_url);

    // Delete only after successful upload
    await fs.unlink(absolutePath);

    return response;

  } catch (error) {
    console.error("Upload failed!");
    console.error("Error code:", error.code);
    console.error("Error message:", error.message);
    console.error("Nested error:", error.error);
    console.error("Full error:", error);

    // Keep local file for debugging/retry
    return null;
  }
};

export { uploadOnCloudinary };
