import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import TechStack from './components/TechStack';
import FeaturedProjects from './components/FeaturedProjects';
import ProjectModal from './components/ProjectModal';
import DevelopmentApproach from './components/DevelopmentApproach';
import ServicesSection from './components/ServicesSection';
import GithubSection from './components/GithubSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedService, setSelectedService] = useState(null);

  const handleContactClick = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreClick = () => {
    const projectsElem = document.getElementById('projects');
    if (projectsElem) {
      projectsElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service) => {
    setSelectedService(service);
    handleContactClick();
  };

  return (
    <div className="min-h-screen bg-[#080C15] text-[#E2E8F0] selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Navigation */}
      <Navbar onContactClick={handleContactClick} />

      {/* Main Content */}
      <main>
        {/* Section 1: Hero */}
        <Hero 
          onExploreClick={handleExploreClick} 
          onContactClick={handleContactClick} 
        />

        {/* Section 2: About Me */}
        <AboutMe />

        {/* Section 3: Tech Stack */}
        <TechStack />

        {/* Section 4: Featured Projects */}
        <FeaturedProjects 
          onSelectProject={(proj) => setSelectedProject(proj)} 
        />

        {/* Section 6: Development Approach */}
        <DevelopmentApproach />

        {/* Section 7: Services I Can Offer */}
        <ServicesSection 
          onSelectService={handleSelectService} 
        />

        {/* Section 8: GitHub & Code */}
        <GithubSection />

        {/* Section 8: Contact Section */}
        <ContactSection 
          selectedService={selectedService} 
        />
      </main>

      {/* Section 9: Footer */}
      <Footer />

      {/* Section 5: Dedicated Project Case Study Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onContactClick={handleContactClick}
        />
      )}
    </div>
  );
}
