import { hiddenDay, MOST_UPLOAD_BYTES } from "@/lib/memories/words";
import { todayInDhaka } from "@/lib/schedule/dates";

/** As large as the album keeps them. */
const LONGEST = 1920;

/**
 * Makes a photo small enough to send, here in the browser, and finds the day it
 * was taken. The file itself, with the place it was taken, stays on the device.
 */
export async function preparePhoto(file: File) {
  const today = todayInDhaka();
  const start = new TextDecoder("latin1").decode(
    await file.slice(0, 256 * 1024).arrayBuffer(),
  );
  const photo = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const scale = Math.min(1, LONGEST / Math.max(photo.width, photo.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(photo.width * scale));
  canvas.height = Math.max(1, Math.round(photo.height * scale));
  canvas.getContext("2d")!.drawImage(photo, 0, 0, canvas.width, canvas.height);
  photo.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.86),
  );
  // Phones keep the memory of a canvas until it is made small.
  canvas.width = canvas.height = 0;
  if (!blob || blob.size > MOST_UPLOAD_BYTES)
    throw new Error("This photo is too detailed to send.");
  return {
    blob,
    takenOn:
      hiddenDay(start, today) ??
      [todayInDhaka(new Date(file.lastModified)), today].toSorted()[0],
  };
}
