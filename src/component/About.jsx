import React, { useRef } from "react";
import profile from "../assets/about2.png";

const About = () => {
  const imgRef = useRef(null);

  const handleMove = (e) => {
    const rect = imgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = -(y - rect.height / 2) / 20;
    const rotateY = (x - rect.width / 2) / 20;

    imgRef.current.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const reset = () => {
    imgRef.current.style.transform =
      "rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* LEFT TEXT */}
        <div className="about-text left">
          <h3>Who I Am</h3>
          <p>
            I am <strong>Madhusmita Sahoo</strong>, an MCA graduate (2025) and
            a dedicated Full-Stack Developer with a strong foundation in
            software development principles. I enjoy solving real-world
            problems through clean, scalable, and efficient code.
          </p>

          <p>
            I am highly motivated to learn new technologies and continuously
            improve my skills while contributing to impactful projects.
          </p>
        </div>

        {/* CENTER IMAGE */}
        <div
          className="about-image"
          ref={imgRef}
          onMouseMove={handleMove}
          onMouseLeave={reset}
        >
          <img src={profile} alt="profile" />
        </div>

        {/* RIGHT TEXT */}
        <div className="about-text right">
          <h3>What I Do</h3>
<p>
  I work as a full-stack web developer, focusing on the design, development, and
  deployment of reliable web applications. My work involves creating structured
  frontend interfaces and implementing backend logic that ensures data
  integrity, security, and performance.
</p>
        </div>

      </div>
    </section>
  );
};

export default About;
