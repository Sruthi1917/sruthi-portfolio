function Skills() {
  const skills = ["HTML", "CSS", "Bootstrap", "JavaScript", "React", "Node.js", "Express", "MongoDB"];

  return (
    <section className="skills" >
      <h2 style={{ fontSize: '36px', marginBottom: '40px', color:"#00adb5" }}>My Skills</h2>
      <div className="skills-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: '20px',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        {skills.map(skill => (
          <div key={skill} >
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
