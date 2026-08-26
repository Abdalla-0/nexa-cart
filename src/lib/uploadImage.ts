import { APP_NAME } from "@/constants/variables";
import cloudinary from "./cloudinary";

export const uploadImage = async ({
  file,
  folder,
  publicId,
}: {
  file: File;
  folder: string;
  publicId: string;
}) => {
  const buffer = Buffer.from(await file.arrayBuffer());

  return new Promise<string>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: `${APP_NAME}/${folder}`,
          public_id: publicId,
          overwrite: true,
          resource_type: "image",
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result!.secure_url);
        },
      )
      .end(buffer);
  });
};
