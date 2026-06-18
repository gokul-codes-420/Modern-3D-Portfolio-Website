import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer (Learning)</h4>
                <h5>Building Mini Projects</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Becoming a full stack developer involves mastering both
              the front-end (what users see) and the back-end (the server-side
              logic and database management). This role is highly versatile and
              in great demand, with many developers in India and globally working in
              this capacity.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>ML & Full Stack Developer</h4>
                <h5>Personal Projects & Portfolio</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Becoming a full stack developer involves mastering
              both the front-end (what users see) and the back-end
              (the server-side logic and database management).
              This role is highly versatile and in great demand, with
              many developers in India and globally working in this capacity.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Aspiring Software Engineer</h4>
                <h5>Ready for Industry</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Working on enterprise-level solutions and contributing to scalable
              software systems. Applying full-stack development skills with
              focus on backend technologies, API development, and system
              architecture. Collaborating with experienced engineers on
              cutting-edge projects.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
