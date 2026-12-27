import "server-only";
import sharp from "sharp";

const LARGE = 1920;
/** Sharp in a row of the album on a good screen. */
const SMALL = { width: 1100, height: 520 };

/**
 * Turns whatever was sent into two clean pictures of our own, and a tiny one to
 * show first. This drops hidden details such as the place a photo was taken,
 * and refuses anything that is not a picture.
 */
export async function keepPicture(input: Buffer) {
  try {
    const { data: large, info } = await sharp(input, {
      limitInputPixels: 30_000_000,
      failOn: "error",
    })
      .rotate()
      .resize({
        width: LARGE,
        height: LARGE,
        fit: "inside",
        withoutEnlargement: true,
      })
      .flatten({ background: "#fff" })
      .webp({ quality: 76 })
      .toBuffer({ resolveWithObject: true });
    const [small, tiny] = await Promise.all([
      sharp(large)
        .resize({ ...SMALL, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 70 })
        .toBuffer(),
      sharp(large)
        .resize({ width: 20, height: 20, fit: "inside" })
        .webp({ quality: 40 })
        .toBuffer(),
    ]);
    return {
      large,
      small,
      blur: "data:image/webp;base64," + tiny.toString("base64"),
      width: info.width,
      height: info.height,
      bytes: large.length + small.length,
    };
  } catch {
    return null;
  }
}
