function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "A personal portfolio built with React and CSS.",
      link: "https://github.com/yourusername/portfolio"
    },
    {
      title: "E-commerce App",
      desc: "Full stack MERN e-commerce application.",
      link: "https://github.com/Sruthi1917/Project_1"
    },
    {
      title: "Book Store",
      desc: "A bookstore platform using Node.js and MongoDB.",
      link: "https://github.com/Sruthi1917/Project_2"
    }
  ];

  return (
    <section className="projects">
      <h2 style={{ fontSize: '40px', marginBottom: '40px' }}>My Projects</h2>
      <div className="projects-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        {projects.map(project => (
          <div key={project.title} >     
          <h3 style={{ marginBottom: '10px',fontSize:"25px" }}>{project.title}</h3>
            <p style={{ marginBottom: '10px',lineHeight:"25px",fontSize:"20px" }}>{project.desc}</p>
            <a href={project.link} target="_blank" style={{
             
              textDecoration: 'none',
              fontWeight: 'bold'
            }}>View Project</a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
