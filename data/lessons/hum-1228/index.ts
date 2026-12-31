import type { Lesson } from "@/lib/lessons/types";
import labBasicConversation from "./lab-basic-conversation";
import labConversation from "./lab-conversation";
import labEnglishDifference from "./lab-english-difference";
import labFormalSpeech from "./lab-formal-speech";
import labJobInterview from "./lab-job-interview";
import labMonologue from "./lab-monologue";
import labNoteTaking from "./lab-note-taking";
import labSeminarPresentation from "./lab-seminar-presentation";
import labTelephoning from "./lab-telephoning";

export const lessons: Lesson[] = [
  labMonologue,
  labConversation,
  labTelephoning,
  labNoteTaking,
  labBasicConversation,
  labJobInterview,
  labSeminarPresentation,
  labFormalSpeech,
  labEnglishDifference,
];
