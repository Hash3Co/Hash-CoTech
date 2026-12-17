import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { NavLink } from "react-router-dom";

const projects = [
  {
    title: "Funeral Home Website",
    description: "Professional website for funeral homes with service listings, obituaries, and online memorial features. Designed with sensitivity and ease of use for grieving families.",
    tags: ["JavaScript", "HTML5", "CSS3", "Responsive Design"],
    image: "https://raw.githubusercontent.com/Hash3Co/Hash-CoTech/main/src/assets/Images/funeral-home.webp?w=500&h=300&fit=crop",
    github: "https://Hash3Co.github.io/funeral-home",
    live: "https://Hash3Co.github.io/funeral-home",
  },
  {
    title: "K2Mol Business Website",
    description: "Corporate website for K2Mol company featuring company profile, services portfolio, team information, and client contact system. Built for professional presentation.",
    tags: ["JavaScript", "Bootstrap", "jQuery", "PHP"],
    image: "https://raw.githubusercontent.com/Hash3Co/Hash-CoTech/main/src/assets/Images/busniess.webp?w=500&h=300&fit=crop",
    github: "https://Hash3Co.github.io/k2mol_website",
    live: "https://k2mol.co.za",
  },
  {
    title: "Sneaker.inc E-Commerce",
    description: "Full-featured online shoe store with product catalog, shopping cart, secure checkout, and order management. Optimized for mobile shopping experience.",
    tags: ["React", "Node.js", "MongoDB", "Stripe API"],
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&h=300&fit=crop",
    github: "https://Hash3Co.github.io/Sneaker.inc",
    live: "https://Hash3Co.github.io/Sneaker.inc",
  },
  {
    title: "Dental Care",
    description: "Property listing platform for rental properties and homes for sale across multiple locations. Features advanced search filters, map integration, and property comparison tools.",
    tags: ["React", "Node.js", "PostgreSQL", "Google Maps API"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&h=300&fit=crop",
    github: "https://github.com/Hash3Co/Dental_Care",
    live: "https://Hash3Co.github.io/Dental_Care",
  },
  {
    title: "Cash Ride - Taxi Fare App",
    description: "Online taxi fare calculation and booking system with real-time pricing, route optimization, and driver matching. Includes fare estimation and trip history.",
    tags: ["JavaScript", "Google Maps API", "Firebase", "Bootstrap"],
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=500&h=300&fit=crop",
    github: "https://github.com/Hashish03/Cash_Ride",
    live: "#",
  },
  {
    title: "Restaurant Reservation System",
    description: "Comprehensive booking platform for restaurants with table management, menu display, online reservations, and customer reviews. Features real-time availability.",
    tags: ["Vue.js", "Express.js", "MySQL", "Socket.io"],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&h=300&fit=crop",
    github: "https://github.com/yourusername/restaurant-booking",
    live: "#",
  },
  {
    title: "Cafe Website",
    description: "Responsive website for a local coffee shop with online ordering and menu management. Features modern design and mobile-first approach.",
    tags: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    image: "https://raw.githubusercontent.com/Hashish03/VireoTech/main/src/assets/Images/cafe.webp?w=500&h=300&fit=crop",
    github: "https://github.com/yourusername/cafe-website",
    live: "https://cafe-website.vercel.app",
  },
];

export function Portfolio() {
  return (
    <section className="portfolio portfolio-showcase">
      <div className="portfolio-container">
        <motion.div
          className="portfolio-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="portfolio-heading">
            Featured Projects
          </h2>
          <p className="portfolio-intro">
            A showcase of my recent work in web development, featuring modern technologies
            and best practices. Each project is hosted on Vercel with source code on GitHub.
          </p>
        </motion.div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="portfolio-item"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
            >
              <div className="portfolio-image">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />
                <div className="portfolio-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-link"
                    aria-label={`View ${project.title} source code on GitHub`}
                  >
                    <Github aria-hidden="true" />
                  </a>
                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="portfolio-link"
                      aria-label={`View ${project.title} live website`}
                    >
                      <ExternalLink aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className="portfolio-content">
                <h3>
                  {project.title}
                </h3>
                <p className="portfolio-description">
                  {project.description}
                </p>
                <div className="portfolio-tags">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="portfolio-cta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
        </motion.div>
      </div>
    </section>
  );
}
