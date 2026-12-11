
function About() {
  const bio = "Saya adalah mahasiswa Sistem Informasi yang memiliki ketertarikan dalam bidang teknologi, pemrograman, dan pengembangan aplikasi.";

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "MySQL",
    "Python"
  ];

  return (
    <section className="section">
      <h2>Tentang Saya</h2>

      <p className="bio">
        {bio}
      </p>

      <h3>Keahlian Saya</h3>

      <div className="skills">
        {skills.map((skill, index) => (
          <span className="skill-item" key={index}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default About;
