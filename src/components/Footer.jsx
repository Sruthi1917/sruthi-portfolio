function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Sruthi Sundar. All rights reserved.
      </p>

      <div className="footer-links">
        <a
          href="https://github.com/your-github-username"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/sruthi-s-1a9759245"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>

        <a href="mailto:sruthisundar37@gmail.com">
          Email
        </a>
      </div>
    </footer>
  )
}

export default Footer
