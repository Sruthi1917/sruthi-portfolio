
function Home() {
  return (
    <section className="home" style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      backgroundColor: '#111',
      color: 'white',
    }}>
      <h1>Hi, I’m Sruthi Sundar</h1>
      <p>Frontend Developer <span> |</span> Backend in  progress </p>
      
      <a 
        href="/Sruthi_Sundar_Resume.pdf" 
        target="_blank" 
        rel="noopener noreferrer"
              
      >
        Download Resume
      </a>
    </section>
  )
}

export default Home
