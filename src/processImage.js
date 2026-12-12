const maxDimension = 8192;
const maxPixels = 32_000_000;

export async function processImage(file, settings, width, height, quality) {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");

  try {
    canvas.width = width ?? bitmap.width;
    canvas.height = height ?? bitmap.height;

    if (
      canvas.width > maxDimension ||
      canvas.height > maxDimension ||
      canvas.width * canvas.height > maxPixels
    ) {
      throw new Error("Choose an output up to 8,192 pixels per side and 32 megapixels.");
    }

    const context = canvas.getContext("2d");
    if (!context) throw new Error("Your browser could not create an image canvas.");

    if (settings.mime === "image/jpeg") {
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
    }

    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, settings.mime, quality));

    if (!blob || blob.type !== settings.mime) {
      throw new Error("Your browser could not export this image format.");
    }

    return blob;
  } finally {
    bitmap.close();
    canvas.width = 0;
    canvas.height = 0;
  }
}
