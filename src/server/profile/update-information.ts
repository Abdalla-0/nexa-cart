"use server";
import prisma from "@/lib/prisma";
import { uploadImage } from "@/lib/uploadImage";
import { updateInfoSchema } from "@/validation/profile";
import { requireUser } from "../server-utils";
import { revalidatePath } from "next/cache";
import { Routes } from "@/constants/enums";
import { isDemoAccount } from "@/demo.config";

const actionUpdateInfo = async (formData: FormData) => {
  try {
    const user = await requireUser();
    const userId = user.id;

    if (isDemoAccount(user.email)) {
      return {
        success: false,
        message: "demo.readOnlyMessage",
      };
    }

    const rawData = {
      name: formData.get("name"),
      phone: formData.get("phone"),
    };
    const validation = updateInfoSchema.safeParse(rawData);

    if (!validation.success) {
      return { success: false, message: validation.error.issues[0].message };
    }

    const imageFile = formData.get("image") as File | null;

    let imageUrl: string | undefined;

    if (imageFile && imageFile.size > 0 && imageFile.name !== "undefined") {
      imageUrl = await uploadImage({
        file: imageFile,
        folder: "users",
        publicId: userId,
      });
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name: validation.data.name,
        phone: validation.data.phone,
        ...(imageUrl && { image: imageUrl }),
      },
    });

    revalidatePath(Routes.PROFILE);
    return {
      success: true,
      message: "forms.messages.successUpdateProfile",
      user: {
        name: updatedUser.name,
        phone: updatedUser.phone,
        image: updatedUser.image,
      },
    };
  } catch (error) {
    console.log(error);
    return { success: false, message: "forms.messages.error" };
  }
};

export default actionUpdateInfo;
