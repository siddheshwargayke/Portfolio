import jobPortalImage from "../Images/image.png";
import amzonclone from "../Images/Screenshot 2026-08-25 104035.png";
import portfolio from "../Images/Screenshot 2026-08-25 112102.png";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const projects = [
  {
    title: "Job Portal",
    description:
      "Full-stack job portal with JWT authentication, role-based access, job posting, and application management.",
    tools: "Java, Spring Boot, Spring Security, JWT, React, SQL",
    image: jobPortalImage,
  },
  {
    title: "Amazon Clone",
    description:
      "Responsive e-commerce interface inspired by Amazon with product browsing, categories and cart functionality.",
    tools: "React, JavaScript, HTML, CSS",
    image:  amzonclone,
  },
  {
    title: "Portfolio Website",
    description:
      "Modern personal portfolio showcasing my skills, projects, experience and developer journey.",
    tools: "React, TypeScript, GSAP, CSS",
    image: portfolio,
  },
  {
    title: "Project 04",
    description: "Coming soon...",
    tools: "Java, Spring Boot",
    image: "/images/placeholder.webp",
  },
  {
    title: "Project 05",
    description: "Coming soon...",
    tools: "React, JavaScript",
    image: "/images/placeholder.webp",
  },
  {
    title: "Project 06",
    description: "Coming soon...",
    tools: "AI, Cloud",
    image: "/images/placeholder.webp",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");

      if (!box.length) return;

      const container = document.querySelector(".work-container");

      if (!container) return;

      const rectLeft = container.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth =
        box[0].parentElement!.getBoundingClientRect().width;

      const padding =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;

      translateX =
        rect.width * box.length -
        (rectLeft + parentWidth) +
        padding;
    }

    setTranslateX();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">

        <h2>
          My <span>Work</span>
        </h2>

        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>

              <div className="work-info">

                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                  </div>
                </div>

                <h4>Tools & Technologies</h4>

                <p>{project.tools}</p>

              </div>

              <WorkImage
                image={project.image}
                alt={project.title}
              />

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Work;