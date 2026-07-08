// UploadBox stores uploads as base64 data URLs (see components/setup/UploadBox.tsx).
// Some backend endpoints validate these fields as real uploaded files
// (image/mime/size rules), so they need converting back to a File before
// being sent as multipart/form-data.
export function dataUrlToFile(dataUrl: string, filename: string): File {
  const [header, base64] = dataUrl.split(",");
  const mimeMatch = header.match(/data:(.*);base64/);
  const mime = mimeMatch?.[1] ?? "application/octet-stream";

  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  const hasExtension = /\.[a-zA-Z0-9]+$/.test(filename);
  const ext = (mime.split("/")[1] || "bin").replace("jpeg", "jpg");
  const finalName = hasExtension ? filename : `${filename}.${ext}`;

  return new File([bytes], finalName, { type: mime });
}
