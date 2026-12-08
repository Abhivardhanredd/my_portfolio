import './Portfolio.css'

function Portfolio() {
  return (
    <div id='main'>
      <h1 id='name'><u>PORTFOLIO</u></h1>
      <div id='imdiv'>
      <div id="img1"><img src="../src/assets/photo.png" alt="" id="photo" /></div>
      <div id='basic'><p>I’m a Computer Science and Engineering graduate specializing in Artificial Intelligence and Machine Learning. I am currently learning Python Full Stack Development with Generative AI at Innomatics Research Labs. I enjoy building responsive, user-friendly web applications using HTML, CSS, JavaScript, and React.js.</p></div>
       </div>
      <h3><u>EDUCATION:</u></h3>
      <h4>Innomatic Research Labs</h4>
      <p>Persuring Python FullStack Development With Generative AI</p>
      <h4>Avanthi Institute Of Engineering And Technology</h4>
      <p>Computer Science And Engineering(Artificial Intelligence And Machine Learning)</p>
      <p>CGPA:7.9</p>
      <h4>Alphores Junior College</h4>
      <p>MPC</p>
      <p>Percentage:85%</p>
      <h4>Akshara High School</h4>
      <p>SSC</p>
      <p>GPA:10</p>
      <h3><u>TECHNICAL SKILLS:</u></h3>
      <div>
        <div className="logo"><img src="../src/assets/html.jpeg" alt="" className="logoimg" />HTML</div>
        <div className="logo"><img src="../src/assets/css.jpeg" alt="" className="logoimg" />CSS</div>
        <div className="logo"><img src="../src/assets/js.jpeg" alt="" className="logoimg" />JAVASCRIPT</div>
        <div className="logo"><img src="../src/assets/react.jpeg" alt="" className="logoimg" />REACTJS</div>
      </div>
      <h3><u>PROJECTS:</u></h3>
      <div>
        <div className="card"><div className="project"><img src="../src/assets/memorychallenge.jpeg" alt="" className="projectimg" /></div>
          <p>Memory Challenge Game is an interactive card matching game that tests focus and memory.
            Players flip cards to find matching pairs while tracking their moves and time.
            Built with HTML, CSS, and JavaScript, it uses animations and game logic for a smooth experience.</p>
        </div>
        <div className="card"><div className="project"><img src="../src/assets/saveenergy.jpeg" alt="" className="projectimg" /></div>
          <p>Power Saver is a responsive web project that helps users understand and reduce daily electricity usage.
            It provides simple energy-saving tips and highlights ways to manage power consumption efficiently.
            Built with HTML, CSS, and JavaScript, the project focuses on a clean, user-friendly interface.</p></div>
      </div>
      <footer>
  <p className="foot">
    <a
      href="https://www.linkedin.com/in/abhivardhan-reddy-aerram/"
      target="_blank"
      rel="noreferrer"
    >
      LinkedIn
    </a>
  </p>

  <p className="foot">
    <a
      href="https://github.com/Abhivardhanredd"
      target="_blank"
      rel="noreferrer"
    >
      GitHub
    </a>
  </p>
</footer>
    </div>
  )
}

export default Portfolio