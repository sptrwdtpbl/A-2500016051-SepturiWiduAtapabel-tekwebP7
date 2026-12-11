
function Projects() {
  const projects = [
    {
      id: 1,
      nama: "Website Profil Pribadi",
      deskripsi: "Membuat website sederhana menggunakan HTML dan CSS.",
      teknologi: "HTML & CSS"
    },
    {
      id: 2,
      nama: "Aplikasi Kasir",
      deskripsi: "Membuat aplikasi kasir sederhana untuk mengelola transaksi.",
      teknologi: "JavaScript"
    },
    {
      id: 3,
      nama: "Sistem Informasi Klinik",
      deskripsi: "Merancang sistem informasi untuk membantu pengelolaan data klinik.",
      teknologi: "React & MySQL"
    }
  ];

  return (
    <section className="section">
      <h2>Proyek Saya</h2>

      {projects.length > 0 ? (
        <div className="projects">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <h3>{project.nama}</h3>

              <p>{project.deskripsi}</p>

              <span className="technology">
                {project.teknologi}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p>Belum ada proyek yang ditambahkan.</p>
      )}
    </section>
  );
}

export default Projects;
