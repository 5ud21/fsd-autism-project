export const sportsData = [
  {
    id: 1,
    name: "Cricket",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfHDQflPfLV9vj4WDSu1vQLDY_niDa5oEXAQ&s",
    video: "https://www.youtube.com/embed/puac7dAv3Zg?si=j0lYVhgteWXysgLy",
    alt: "Cricket bat and ball"
  },
  {
    id: 2,
    name: "Football",
    image: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
    video: "https://www.youtube.com/embed/mOVRckqg0Uw?si=82GnQebuK9pRmL3E",
    alt: "Football/Soccer ball"
  },
  {
    id: 3,
    name: "Basketball",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
    video: "https://www.youtube.com/embed/G6go_js-qoU?si=POt4_YyVocYGrm-i",
    alt: "Basketball"
  },
  {
    id: 4,
    name: "Tennis",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX1luHx8dSqlOUCGIS8_SPvDbF1WwLv2canA&s",
    video: "https://www.youtube.com/embed/IoTEHqeM-Is?si=NllaKdHi9wxutOp-",
    alt: "Tennis racket and ball"
  },
  {
    id: 5,
    name: "Swimming",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbSI2X9ZS2NK5A9yhtgXAGKrEJCjQ-DVDzpg&s",
    video: "https://www.youtube.com/embed/q14W1uCJag4?si=c6VrsmBcyTju38nh",
    alt: "Swimming pool"
  }
];

// Shuffle function to randomize the right column
export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};