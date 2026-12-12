export const baseUrl = "https://aioconverter.docm.workers.dev";

export const guides = {
  "jpg-to-png": {
    title: "JPG to PNG Converter",
    summary: "Convert JPG or JPEG photos to PNG in your browser. Keep the original pixel dimensions and preview the PNG before downloading.",
    step: "Choose a JPG or JPEG photo and select Convert image.",
    benefit: "PNG is useful for further editing because saving it again as PNG avoids another round of JPEG compression.",
    faq: [
      ["Does converting restore lost detail?", "No. Any blur or artifacts already in the JPEG remain in the PNG."],
      ["Why is the PNG larger?", "PNG stores pixels losslessly. Detailed photographs often take up more space in PNG than in JPEG."]
    ]
  },
  "png-to-jpg": {
    title: "PNG to JPG Converter",
    summary: "Turn a PNG into a JPG with a white background. Preview the result and check its file size without uploading your image.",
    step: "Choose a PNG and select Convert image. Check the edges against the white background.",
    benefit: "JPG works well for photographs and forms that only accept JPEG uploads.",
    faq: [
      ["What happens to transparent pixels?", "The converter places your image on white before exporting because JPEG cannot store transparency."],
      ["Should I convert screenshots?", "Keep the PNG if small text or sharp lines matter. JPEG compression can soften those edges."]
    ]
  },
  "webp-to-png": {
    title: "WebP to PNG Converter",
    summary: "Convert a WebP image to a static PNG for editors and forms that require PNG. Preserve transparency and preview the result locally.",
    step: "Choose a WebP file and select Convert image.",
    benefit: "PNG keeps transparent edges intact, which is useful for logos and cutouts.",
    faq: [
      ["Will an animated WebP keep moving?", "No. The output is a single still image."],
      ["Can the PNG be bigger than the WebP?", "Yes. WebP often compresses photos more efficiently. Check the output size before downloading."]
    ]
  },
  "compress-image": {
    title: "Image Compressor",
    summary: "Compress JPG, PNG or WebP images to WebP. Adjust quality in your browser and compare the output size with the original.",
    step: "Select a JPG, PNG or WebP image. Start at 75% quality and choose Compress image.",
    benefit: "You can reduce file size while keeping the original width and height.",
    faq: [
      ["Can I target a specific file size?", "The slider controls quality. Lower it and compress again until the displayed size fits your limit."],
      ["Why did the file grow?", "An already optimized image can be smaller than the new WebP. Try lower quality or keep the original."]
    ]
  },
  "resize-image": {
    title: "Image Resizer",
    summary: "Resize a JPG, PNG or WebP image to exact pixel dimensions and download a PNG. Set width and height directly in your browser.",
    step: "Choose a JPG, PNG or WebP file, enter both dimensions in pixels and select Resize image.",
    benefit: "Set exact dimensions for thumbnails or profile pictures. The fields start with the original dimensions.",
    faq: [
      ["How can I avoid stretching?", "Scale both dimensions by the same factor. For example, reduce 1200 × 800 to 600 × 400."],
      ["What is the maximum size?", "Each side can be up to 8,192 pixels and the total must stay at or below 32 million pixels."]
    ]
  }
};
