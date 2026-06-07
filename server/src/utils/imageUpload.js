const cloudinary = require("cloudinary").v2;
const sharp = require("sharp");

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

function publicIdFromCloudinaryUrl(url) {
    if (!url || typeof url !== "string") return null;
    if (!url.includes("res.cloudinary.com")) return null;
    const marker = "/upload/";
    const idx = url.indexOf(marker);
    if (idx === -1) return null;
    let pathPart = url.slice(idx + marker.length).split("?")[0];
    const segments = pathPart.split("/").filter(Boolean);
    let i = 0;
    while (i < segments.length) {
        const s = segments[i];
        if (s.includes(",")) {
            i++;
            continue;
        }
        if (/^v\d+$/i.test(s)) {
            i++;
            continue;
        }
        break;
    }
    if (i >= segments.length) return null;
    const rest = segments.slice(i).join("/");
    return rest.replace(/\.[^/.]+$/, "") || null;
}

async function uploadFileToCloudinary(file, folder) {
    const compressedBuffer = await sharp(file.data)
        .resize({ width: 1024 })
        .toFormat("jpeg", { quality: 70 })
        .toBuffer();

    const dataUri = `data:image/jpeg;base64,${compressedBuffer.toString("base64")}`;

    const result = await cloudinary.uploader.upload(dataUri, {
        folder,
        resource_type: "image",
        use_filename: true,
        unique_filename: true,
    });

    return result.secure_url;
}

async function deleteFileFromCloudinary(fileUrl) {
    try {
        if (!fileUrl) return;
        const publicId = publicIdFromCloudinaryUrl(fileUrl);
        if (!publicId) return;
        await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
    } catch (error) {
        console.log("Error deleting image from Cloudinary:", error.message);
    }
}

async function imageUpload(file, existingImageUrl) {
    try {
        if (existingImageUrl) {
            await deleteFileFromCloudinary(existingImageUrl);
        }

        const url = await uploadFileToCloudinary(file, "fileUploadFolder");
        return url;
    } catch (error) {
        throw new Error("Error in imageUpload: " + error.message);
    }
}

async function multipleImageUpload(req) {
    try {
        let files = req.files?.imageFiles;
        if (!files) throw new Error("No files received");

        if (!Array.isArray(files)) {
            files = [files];
        }

        const urls = [];

        for (const file of files) {
            const url = await imageUpload(file);
            urls.push(url);
        }

        return urls;
    } catch (error) {
        throw new Error("Error in multipleImageUpload: " + error.message);
    }
}

module.exports = {
    imageUpload,
    multipleImageUpload,
};
