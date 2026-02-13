
import { TimelineEvent, QuizQuestion } from './types';

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    date: 'The Early Game',
    title: 'Bug yang Jadi Plot Twist 👾',
    description: 'Inget gak pas avatar kamu nge-stuck di map? Kamu nyapa aku duluan buat minta tolong. Dari situ kita saling "carry" sampe finish. Literally plot twist paling indah!',
    icon: 'fa-gamepad'
  },
  {
    date: 'The Grind Era',
    title: 'Riding the Wave 🌊',
    description: 'Abis malam itu, aku bener-bener usahain biar chat kita nggak "dead air". Aku gas terus nyari topik biar kita tetep "locked in" dan nggak putus streak chat-nya.',
    icon: 'fa-bolt-lightning'
  },
  {
    date: 'Digital Intimacy',
    title: 'Voice Call & Deep Talks 📱',
    description: 'Kita pindah platform chat dan mulai makin deket. Dari spill kesukaan sampe yang gak disuka, semua kita bahas. Akhirnya jadi rutinitas wajib call tiap malem walaupun se-simple buat nanya "how\'s your day, My Love?"',
    icon: 'fa-microphone-lines'
  },
  {
    date: 'Your Special Day',
    title: 'The Pink Surprise 🌸',
    description: 'Pas ulang tahun kamu, aku kirim buket mawar pink plus bunga-bunga cantik lainnya. Respon kamu saat itu buat aku sangat terharu. Literally "core memory" buat aku!',
    icon: 'fa-heart'
  },
  {
    date: 'Virtual Rituals',
    title: 'Virtual Date 🎬',
    description: 'Pagi sampe petang sibuk grinding kegiatan kita masing-masing, tapi malemnya selalu ada slot buat cerita, main game bareng, atau watching movie together. Definisi dari "quality time" walaupun virtual.',
    icon: 'fa-clapperboard'
  },
  {
    date: 'Present Day',
    title: 'Manifesting In Real Life Meeting ✈️',
    description: 'Sekarang kita udah sesering itu ngobrol di chat setiap hari. Sekarang aku juga lagi berusaha dan fokus manifesting biar kita bisa beneran ketemu In Real Life secepatnya!',
    icon: 'fa-plane'
  }
];

export const QUIZ_DATA: QuizQuestion[] = [
  {
    question: "Apa alasan Bibuy pertama kali nyapa aku di game?",
    options: ["Minta item", "Avatar-nya ngebug di map", "Ngetes skill mainku", "Salah room"],
    correctIndex: 1,
    funFact: "Gara-gara bug itu, eh sekarang malah hati kita yang nyangkut selamanya! 😂"
  },
  {
    question: "Warna bunga apa yang aku kirim pas ulang tahun Bibuy kemarin?",
    options: ["Classic Red", "Aesthetic White", "Full Pink Pretty", "Dark Purple"],
    correctIndex: 2,
    funFact: "Bunga pink mawar itu literal representasi kamu yang paling pretty!"
  },
  {
    question: "Apa rutinitas 'healing' kita tiap malem kalau lagi luang?",
    options: ["Tidur bareng (stay on mic)", "Nonton bola bareng", "Voice call & sharing day", "Mabar ranking"],
    correctIndex: 2,
    funFact: "Suara kamu itu literal moodbooster paling premium buat aku, Ceng."
  }
];
