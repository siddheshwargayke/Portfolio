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
                <h4>Full Stack Java Developer</h4>
                <h5>Personal Projects</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Building full-stack applications using Java, Spring Boot, Spring Security, React, SQL and REST APIs.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Backend Developer</h4>
                <h5>Job Portal Project</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Developed a role-based job portal with authentication, JWT security, job management and application features.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>IT Engineering Student</h4>
                <h5>Sinhgad Institute of Technology</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Pursuing BE in Information Technology while strengthening skills in Java, DSA, Web Development and Software Engineering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
