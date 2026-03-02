// src/components/Gallery.jsx
const items = [
  {
    src: "https://thumbs.dreamstime.com/z/online-courses-concept-vector-illustration-teaching-students-internet-learning-computer-programming-best-training-certification-155177014.jpg",
    label: "ONLINE COURSES",
  },
  {
    src: "https://www.teachingexpertise.com/wp-content/uploads/2023/07/FI-39-Educational-Games-For-Students.png",
    label: "GAMES",
  },
  {
    src: "https://templatemag.com/wp-content/uploads/educat-education-website-template.jpg",
    label: "EDUCATIONAL WEBSITES",
  },
  { src: "https://photo2.tinhte.vn/data/attachment-files/2023/11/8197548_ebook4.jpg", label: "E-BOOKS" },
  { src: "https://i.pinimg.com/originals/bf/a3/51/bfa351ab8951e4783980e99d6089f80f.png", label: "DIGITAL WORKSHEETS" },
  {
    src: "https://www.eleapsoftware.com/wp-content/uploads/2020/02/5-made-easy-scaled.jpg.webp",
    label: "LEARNING MANAGEMENT SYSTEMS",
  },
];

export default function Gallery() {
  return (
    <div className="gallery">
      {items.map((it) => (
        <div className="image-container" key={it.label}>
          <img className="zoom-image" src={it.src} alt={it.label} />
          <p>{it.label}</p>
        </div>
      ))}
    </div>
  );
}
