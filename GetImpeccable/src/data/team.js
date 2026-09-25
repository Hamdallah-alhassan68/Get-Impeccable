/* Shared team data — used by the About page (featured) and the Meet Our Team page.
   NOTE: bios and LinkedIn links are still placeholders; edit later.
   Photos are stored in src/assets and imported below, named after each person. */
import hamdallahPic from "../assets/Hamda.webp";

const teamMembers = [
  {
    name: "Precious Andin",
    role: "Founder & Executive Director",
    country: "Cameroon",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    linkedin: "https://www.linkedin.com/in/precious-andin",
    summary:
      "Precious is the founder of Get Impeccable, having started it in April 2023 as a YouTube channel before growing it into a Pan-African youth movement. She is passionate about life skills, self-love, and creating spaces where young Africans can grow, lead, and belong.",
  },
  {
    name: "Nafissatou",
    role: "Regional Coordinator",
    country: "Cameroon",
    image: "https://randomuser.me/api/portraits/women/21.jpg",
    linkedin: "https://www.linkedin.com/in/nafissatou",
    summary:
      "Nafissatou coordinates Get Impeccable's activities across Cameroon. She brings strong community ties and a passion for youth empowerment, ensuring programs reach young people in their local context.",
  },
  {
    name: "Aswan Eugene",
    role: "Regional Coordinator",
    country: "Kenya",
    image: "https://randomuser.me/api/portraits/men/86.jpg",
    linkedin: "https://www.linkedin.com/in/aswan-eugene",
    summary:
      "Aswan leads Get Impeccable's work in Kenya. With a background in youth development, he supports program delivery, partnerships, and the growth of the movement across the region.",
  },
  {
    name: "Kwame Asante",
    role: "Programs Lead",
    country: "Cameroon",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    linkedin: "https://www.linkedin.com/in/kwame-asante",
    summary:
      "Kwame designs and oversees the programs that bring Get Impeccable's pillars to life. He cares deeply about making every session practical, engaging, and impactful.",
  },
  {
    name: "Fatima Diallo",
    role: "Partnerships Manager",
    country: "Cameroon",
    image: "https://randomuser.me/api/portraits/women/79.jpg",
    linkedin: "https://www.linkedin.com/in/fatima-diallo",
    summary:
      "Fatima builds and manages the partnerships that expand Get Impeccable's reach. She is focused on creating collaborations that deliver real value for young people and communities.",
  },
  {
    name: "Kehinde Ojo",
    role: "Communications Lead",
    country: "Kenya",
    image: "https://randomuser.me/api/portraits/men/11.jpg",
    linkedin: "https://www.linkedin.com/in/kehinde-ojo",
    summary:
      "Kehinde tells the Get Impeccable story across digital media. He shapes content that inspires young audiences and amplifies the voices of the movement.",
  },
  {
    name: "Selena Amondi",
    role: "Community Engagement Officer",
    country: "Kenya",
    image: "https://randomuser.me/api/portraits/women/56.jpg",
    linkedin: "https://www.linkedin.com/in/selena-amondi",
    summary:
      "Selena keeps the community at the heart of Get Impeccable. She plans engagement activities, listens to members, and helps turn ideas into shared action.",
  },
  {
    name: "Michael Kimathi",
    role: "Finance & Operations Officer",
    country: "Kenya",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
    linkedin: "https://www.linkedin.com/in/michael-kimathi",
    summary:
      "Michael manages the finances and operations that keep Get Impeccable running smoothly. He brings structure, transparency, and accountability to every initiative.",
  },
  {
    name: "Hamdallah Allhassan",
    role: "Web Developer",
    country: "Kenya",
    image: hamdallahPic,
    linkedin: "https://www.linkedin.com/in/hamdallah-allhassan",
    summary:
      "Hamdallah builds and maintains Get Impeccable's digital platforms, ensuring the movement's story, programs, and opportunities reach young people across the continent online.",
  },
];

export default teamMembers;