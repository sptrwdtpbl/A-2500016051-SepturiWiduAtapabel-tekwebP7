
function Header() {
  const nama = "Septuri Widu Atpabel";
  const tagline = "Mahasiswa Sistem Informasi | Web Developer";

  return (
    <header className="header">
      <div className="foto-profil">
        SA
      </div>

      <h1>{nama}</h1>
      <p>{tagline}</p>

      <span className="status">
        Mahasiswa Aktif
      </span>
    </header>
  );
}

export default Header;
