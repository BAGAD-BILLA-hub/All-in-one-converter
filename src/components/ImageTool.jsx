import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { tools } from "../data/tools.js";

const imageTools = {
  "jpg-to-png": { accept: ".jpg,.jpeg,image/jpeg", mime: "image/png", extension: "png" },
  "png-to-jpg": { accept: ".png,image/png", mime: "image/jpeg", extension: "jpg" },
  "webp-to-png": { accept: ".webp,image/webp", mime: "image/png", extension: "png" },
  "compress-image": { mime: "image/webp", extension: "webp" },
  "resize-image": { mime: "image/png", extension: "png" },
};
const maxDimension = 8192;
const maxPixels = 32_000_000;
const minimumLoadingMs = 6000;

function sizeLabel(bytes) {
  return bytes < 1024 ? bytes + " B" : (bytes / 1024).toFixed(1) + " KB";
}

async function processImage(file, settings, width, height, quality) {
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

function ConversionLoading({ onCancel }) {
  const [elapsed, setElapsed] = useState(0);
  const panelRef = useRef(null);

  useEffect(() => {
    panelRef.current.focus();
    const start = performance.now();
    const timer = window.setInterval(() => {
      const time = performance.now() - start;
      setElapsed(Math.min(time, minimumLoadingMs));
      if (time >= minimumLoadingMs) window.clearInterval(timer);
    }, 100);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section ref={panelRef} tabIndex={-1} aria-label="Conversion in progress"
      className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div role="status" className="flex items-center gap-3">
        <span aria-hidden="true"
          className="size-5 rounded-full border-2 border-blue-200 border-t-blue-700 motion-safe:animate-spin dark:border-slate-700 dark:border-t-blue-400" />
        <h2 className="text-xl font-semibold">Processing your image</h2>
      </div>
      <progress aria-label={elapsed < minimumLoadingMs ? "Minimum wait" : "Conversion still in progress"}
        max={minimumLoadingMs} value={elapsed < minimumLoadingMs ? elapsed : undefined}
        className="mt-4 block h-2 w-full accent-blue-600" />
      <div aria-label="Advertisement"
        className="mt-6 grid min-h-32 place-items-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400">
        Advertisement
      </div>
      <button type="button" onClick={onCancel}
        className="mt-5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
        Cancel conversion
      </button>
    </section>
  );
}

function ImageForm({ tool, settings }) {
  const compress = tool.slug === "compress-image";
  const resize = tool.slug === "resize-image";
  const action = compress ? "Compress image" : resize ? "Resize image" : "Convert image";
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const previewRef = useRef(null);
  const downloadRef = useRef(null);
  const activeConversion = useRef(null);
  const [error, setError] = useState("");
  const [reading, setReading] = useState(false);
  const [converting, setConverting] = useState(false);
  const busy = reading || converting;
  const [quality, setQuality] = useState(75);
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  useEffect(() => {
    if (!result) return;
    const url = URL.createObjectURL(result);
    const preview = previewRef.current;
    const download = downloadRef.current;
    preview.src = url;
    download.href = url;
    return () => URL.revokeObjectURL(url);
  }, [result]);

  async function selectFile(event) {
    const selected = event.target.files[0];
    setFile(null);
    setResult(null);
    setError("");
    setWidth("");
    setHeight("");
    if (!selected) return;

    const format = selected.name.split(".").pop().toLowerCase();
    const accept = settings.accept ?? ".jpg,.jpeg,.png,.webp";
    if (!accept.split(",").includes("." + format)) {
      setError("Choose an image in one of the supported formats.");
      return;
    }

    setReading(true);
    try {
      const bitmap = await createImageBitmap(selected);
      setWidth(bitmap.width);
      setHeight(bitmap.height);
      bitmap.close();
      setFile(selected);
    } catch {
      setError("This image could not be opened. Try another file.");
    } finally {
      setReading(false);
    }
  }

  async function submit(event) {
    event.preventDefault();
    if (!file || busy) return;
    const conversionId = Symbol();
    activeConversion.current = conversionId;
    setConverting(true);
    setResult(null);
    setError("");

    const minimumWait = new Promise((resolve) => window.setTimeout(resolve, minimumLoadingMs));
    const [conversion] = await Promise.allSettled([
      processImage(
        file,
        settings,
        resize ? Number(width) : undefined,
        resize ? Number(height) : undefined,
        compress ? quality / 100 : 0.92,
      ),
      minimumWait,
    ]);

    if (activeConversion.current !== conversionId) return;
    activeConversion.current = null;

    if (conversion.status === "fulfilled") {
      setResult(conversion.value);
    } else {
      setError(conversion.reason?.message || "The image could not be processed.");
    }
    setConverting(false);
  }

  function cancelConversion() {
    activeConversion.current = null;
    setConverting(false);
  }

  const filename = file && file.name.replace(/\.[^.]+$/, "") +
    (resize ? "-resized" : compress ? "-compressed" : "") + "." + settings.extension;

  return (
    <main className="mx-auto max-w-2xl px-5 py-12">
      <Link to="/#tools" className="font-medium text-blue-700 dark:text-blue-300">← All tools</Link>
      <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100">{tool.name}</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">{tool.description}</p>
      <form hidden={converting} onSubmit={submit} className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <fieldset disabled={busy} className="space-y-5">
          <div>
            <label htmlFor="image-file" className="block font-semibold text-slate-900 dark:text-slate-100">Image file</label>
            <input
              id="image-file"
              type="file"
              accept={settings.accept ?? ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"}
              onChange={selectFile}
              className="mt-2 block w-full rounded-lg border border-slate-300 p-2 dark:border-slate-700 dark:bg-slate-950 text-sm file:mr-3 file:rounded-md file:bg-blue-50 file:px-3 file:py-2 file:font-semibold file:text-blue-700"
            />
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Output format {settings.extension.toUpperCase()}</p>
            {settings.mime === "image/jpeg" && (
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Transparent areas appear white in the JPG.</p>
            )}
            {file && <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Original size {sizeLabel(file.size)}</p>}
          </div>

          {resize && (
            <div className="grid grid-cols-2 gap-4">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Width (px)
                <input type="number" min="1" max={maxDimension} required value={width}
                  onChange={(event) => { setWidth(event.target.value); setResult(null); }}
                  className="mt-1 w-full rounded-lg border border-slate-300 p-2 dark:border-slate-700 dark:bg-slate-950" />
              </label>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Height (px)
                <input type="number" min="1" max={maxDimension} required value={height}
                  onChange={(event) => { setHeight(event.target.value); setResult(null); }}
                  className="mt-1 w-full rounded-lg border border-slate-300 p-2 dark:border-slate-700 dark:bg-slate-950" />
              </label>
            </div>
          )}

          {compress && (
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Quality {quality}%
              <input type="range" min="5" max="100" value={quality}
                onChange={(event) => { setQuality(Number(event.target.value)); setResult(null); }}
                className="mt-2 block w-full accent-blue-600" />
            </label>
          )}

          <button type="submit" disabled={!file || busy}
            className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50">
            {reading ? "Opening image…" : action}
          </button>
        </fieldset>
        {error && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{error}</p>}
      </form>

      {converting && <ConversionLoading onCancel={cancelConversion} />}

      {result && (
        <section aria-label="Image result" className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Your image is ready</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Output size {sizeLabel(result.size)}
            {compress && (result.size < file.size
              ? " · " + Math.round((1 - result.size / file.size) * 100) + "% smaller"
              : " · Try lowering the quality for a smaller file.")}
          </p>
          <img ref={previewRef} alt="Processed image preview"
            className="mt-4 max-h-72 max-w-full rounded-lg bg-slate-100 object-contain dark:bg-slate-800" />
          <a ref={downloadRef} download={filename}
            className="mt-4 inline-block rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">
            Download {settings.extension.toUpperCase()}
          </a>
        </section>
      )}
    </main>
  );
}

export default function ImageTool() {
  const { slug } = useParams();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const tool = tools.find((item) => item.slug === slug && item.category === "Image");

  if (!tool) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-12">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Tool unavailable</h1>
        <Link to="/#tools" className="mt-4 inline-block text-blue-700 dark:text-blue-300">Browse tools</Link>
      </main>
    );
  }

  return <ImageForm key={slug} tool={tool} settings={imageTools[slug]} />;
}
