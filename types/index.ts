export type Theme = "ay" | "ft";

export interface LyricLine {
  t: number | null;   // timestamp in seconds, null = not yet timed
  text: string;
  section?: string;   // if present, renders a section label above this line
  italic?: boolean;
}

export interface TimedLetter {
  t: number;          // timestamp in seconds to show this letter
  text: string;       // letter content paragraph
}

export interface SongData {
  id: string;
  title: string;
  artist: string;
  art: string;        // path under /public  e.g. "/ay-art.jpg"
  mp3: string;        // path under /public  e.g. "/about-you.mp3"
  theme: Theme;
  lines: LyricLine[];
  letters?: TimedLetter[]; // romantic letters synced with the song
  letterParagraphs?: string[]; // full paragraph letters for code editing
  photoCaptions?: string[]; // optional custom captions matching SLIDESHOW_PHOTOS
}

