import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import project1Img from '../assets/fooddel.jpg';
import project2Img from '../assets/e-com.jpg';
import project3Img from '../assets/currency.jpg';
import project4Img from '../assets/bus.png';
import bgImage from '../assets/project-bg.jpg';
import socialMediaImg from '../assets/SM.jpg';
import adminTextilesImg from '../assets/admin-texttils.jpg';
import whatsappImg from '../assets/whatsapp.jpg';

const projects = [
  {
    title: 'Admin Textiles',
    description: 'Admin dashboard for textile management built with React. Includes product, order, and user management. ',
    image: adminTextilesImg,
    link: 'https://texttils-frontend.vercel.app/',
    github: 'https://github.com/kavinkumar-mca-23/Texttails-Admin',
  },
  {
    title: 'Social Media Platform',
    description: 'A full-stack social media app built with React for the frontend and Node.js/MongoDB for the backend. Features include user authentication, posting, and real-time updates.',
    image: socialMediaImg,
    link: 'https://main-tasks.onrender.com',
    github: 'https://github.com/kavinkumar-mca-23/Main-Tasks',
  },
  {
    title: 'WhatsApp Clone',
    description: 'A simple WhatsApp clone built with React for the frontend and Node.js with WebSocket.io for real-time messaging. Data is stored in MongoDB.',
    image: whatsappImg,
    link: 'https://react-javascript-fn.onrender.com/',
    github: 'https://github.com/kavinkumar-mca-23/React-Javascript',
  },
   {
    title: 'E-Commerce',
    description: 'Online shopping experience with responsive design and smooth navigation using React.js.',
    image: project2Img,
    link: 'https://ecom-pegx.onrender.com/',
    github:'https://github.com/kavinkumar-mca-23/E-commerce'
  },
  {
    title: 'Food Delivery',
    description: 'Built with React.js and JavaScript, this food ordering website provides seamless UX with real-time updates.',
    image: project1Img,
    link: 'https://fooddeliverywebsite-2s1b.onrender.com',
  },
 
  {
    title: 'Currency Converter',
    description: 'Convert currencies in real time using JavaScript and REST APIs with a clean, responsive interface.',
    image: project3Img,
    link: 'https://vishnu-mca2023.github.io/Currency/',
  },
  {
    title: 'College Transport System',
    description: 'MERN stack-based system for bus booking, real-time tracking, and schedule management.',
    image: project4Img,
    link: 'https://transportation-managementsystem-frontnend.onrender.com',
  },
];

const Projects = () => {
  return (
    <section className="projects-section" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="projects-container">
        <h2 className="projects-heading">PROJECTS</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="item project-card" key={index}>
              <img src={project.image} alt={project.title} className="project-img" />
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-links">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link" title="Live Demo">
                    <FaExternalLinkAlt /> Live
                  </a>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link" title="GitHub Repository">
                      <FaGithub /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Internal Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500&display=swap');

        .projects-section {
          padding: 40px 0;
          background-size: cover;
          background-position: center;
          background-color: #111;
          color: #fff;
          min-height: 100vh;
          font-family: 'Orbitron', sans-serif;
          padding-left: 250px;
        }

        .projects-container {
          width: 90%;
          margin: auto;
        }

        .projects-heading {
          text-align: center;
          color: #00c6ff;
          margin-bottom: 40px;
        }

        .projects-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          justify-content: center;
        }

        .project-card {
          background: #222;
          border-radius: 12px;
          width: 300px;
          overflow: hidden;
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }

        .project-card:hover {
          transform: scale(1.05) rotate(1deg);
          box-shadow: 0 16px 30px rgba(0, 0, 0, 0.5);
        }

        .project-img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .project-body {
          padding: 20px;
        }

        .project-title {
          color: #00ffe5;
          margin-bottom: 10px;
          font-size: 1.4rem;
          font-family: 'Orbitron', 'Segoe UI', Arial, sans-serif;
          font-weight: 700;
          letter-spacing: 1px;
          text-shadow: 0 2px 8px rgba(0,0,0,0.2);
        }

        .project-description {
          font-size: 1rem;
          color: #e0e0e0;
          margin-bottom: 18px;
          font-family: 'Segoe UI', Arial, sans-serif;
          font-weight: 400;
          line-height: 1.6;
        }

        .project-links {
          display: flex;
          gap: 18px;
          margin-top: 8px;
        }

        .project-link {
          color: #00c6ff;
          text-decoration: none;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 17px;
          transition: color 0.2s, transform 0.2s;
          font-family: 'Orbitron', 'Segoe UI', Arial, sans-serif;
        }

        .project-link:last-child {
          margin-left: 12px;
        }

        .project-link:hover {
          color: #00ffe5;
          transform: translateY(-2px) scale(1.08);
        }

        /* Responsive Tablet */
        @media (max-width: 1024px) {
          .projects-section {
            padding-left: 0;
          }
        }

        /* Responsive Mobile */
        @media (max-width: 768px) {
          .project-card {
            width: 90%;
          }

          .projects-section {
            padding: 20px 10px;
          }

          .project-description {
            font-size: 13px;
          }
        }

        @media (max-width: 480px) {
          .project-title {
            font-size: 18px;
          }

          .project-description {
            font-size: 12px;
          }

          .project-link {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
