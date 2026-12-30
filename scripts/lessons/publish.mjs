// Production builds keep the audio in the private bucket, outside the server function.
import { readFile } from "node:fs/promises";
import { config } from "dotenv";
import { load } from "./project.mjs";

if (process.env.VERCEL_ENV && (process.env.VERCEL_ENV !== "production" || process.env.GUEST_DEMO)) process.exit();
config({path: ".env.local", quiet: true});
const {recordingKeys,saveFile}=await load("lib/storage.ts");
const {default: times}=await load("data/lessons/times.json");
const known=await recordingKeys();
const missing=Object.entries(times).filter(([id,t])=>!known.has(`lessons/${id}-${t.sounds}.mp3`));
console.log(missing.length, "new recordings");
if(process.argv.includes("--save")){
  const queue=missing.values();
  await Promise.all(Array.from({length:4},async()=>{
    for(const [id,track] of queue){
      const data=await readFile(`public/lessons/${id}.mp3`);
      await saveFile(`lessons/${id}-${track.sounds}.mp3`,data,"audio/mpeg");
    }
  }));
}
