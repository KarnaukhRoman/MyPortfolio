import React, { useState, useEffect } from "react";
// import data from "../../database/about.json"; // Импорт JSON
import ImgAbout from "../../../public/images/i-am-2.jpg";
import useFetch from "../../utils/hooks"
// 
import {API_URL} from '../../main'
import './styles.scss';

// Icons for skills
import { DiHtml5, DiCss3, DiJavascript, DiReact } from 'react-icons/di';
import { DiPython, DiDjango } from 'react-icons/di';
import { DiPostgresql, DiMongodb, DiRedis } from 'react-icons/di';
import { DiDocker, DiGit } from 'react-icons/di';
import { FaGithub } from 'react-icons/fa';
import { SiFastapi } from 'react-icons/si';

const categoryIcons = {
  experience: (color="#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 3v4"/><path d="M8 3v4"/></svg>,
  skills: (color="#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94"/><path d="M9.69 8h11.48"/><path d="M7.38 12l5.74-9.94"/><path d="M9.69 16L3.95 6.06"/><path d="M14.31 16H2.83"/></svg>,
  education: (color="#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12l-10-7-10 7 10 7 10-7z"/><path d="M2 12v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-7"/></svg>,
  biography: (color="#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v9"/><path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v1z"/></svg>,
};

// Icon mapping for skills
const skillIcons = {
  // Frontend
  html5: () => <DiHtml5 className="skill-icon" />,
  css3: () => <DiCss3 className="skill-icon" />,
  javascript: () => <DiJavascript className="skill-icon" />,
  react: () => <DiReact className="skill-icon" />,
  
  // Backend
  python: () => <DiPython className="skill-icon" />,
  django: () => <DiDjango className="skill-icon" />,
  fastapi: () => <SiFastapi className="skill-icon" />,
  aiohttp: () => <DiPython className="skill-icon" />, // Using Python icon as placeholder
  
  // Database
  postgresql: () => <DiPostgresql className="skill-icon" />,
  mongodb: () => <DiMongodb className="skill-icon" />,
  redis: () => <DiRedis className="skill-icon" />,
  
  // DevOps
  docker: () => <DiDocker className="skill-icon" />,
  git: () => <DiGit className="skill-icon" />,
  github: () => <FaGithub className="skill-icon" />,
};

function About() {
    const [selectedCategory, setSelectedCategory] = useState("");
    const categoryOrder = ["experience", "skills", "education", "biography"];
    const { data, error, loading } = useFetch(`${API_URL}/about`)
 
    useEffect(() => {
    if (data?.categories) {  
        const categories = Object.keys(data.categories).sort(
        (a, b) => categoryOrder.indexOf(a) - categoryOrder.indexOf(b)
        );
        setSelectedCategory(categories[0]);
    }
    }, [data]);

    if (!data || !data.categories) return <div>Loading...</div>;
        const categories = Object.keys(data.categories).sort(
        (a, b) => categoryOrder.indexOf(a) - categoryOrder.indexOf(b)
    );

    // Function to render skill icon
    const renderSkillIcon = (iconName) => {
        const IconComponent = skillIcons[iconName];
        return IconComponent ? <IconComponent /> : null;
    };


    return (
    <div className="about">
        <section className="about-block">
            <div className="about-block__image">
                <img src={ImgAbout} alt="" />
            </div>
            <div className="about-block__text">
                <p>{data.about_me.summary}</p>
            </div>
        </section>
        <section className="about-description">
            <div className="about-description__tabs">
                {categories.map((category) => (
                    <button
                        key={category}
                        className={`about-tab${selectedCategory === category ? ' about-tab--active' : ''}`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        <span className="about-tab__icon">{categoryIcons[category](selectedCategory === category ? "#222" : "#fff")}</span>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                ))}
            </div>
            <div className="about-description__detail">
                <h1>{selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}</h1>
                <div className="about-cards">
                    {selectedCategory === "education" &&
                        data.categories.education.map((edu, index) => (
                            <div 
                                key={index} 
                                className={`about-card${edu.link ? ' about-card--clickable' : ''}`}
                                onClick={edu.link ? () => window.open(edu.link, '_blank', 'noopener,noreferrer') : undefined}
                                style={edu.link ? { cursor: 'pointer' } : {}}
                            >
                                <div className="about-card__education-header">
                                    {edu.icon && (
                                        <div className="about-card__education-icon">
                                            <img 
                                                src={`/${edu.icon}`} 
                                                alt={`${edu.place} logo`}
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                }}
                                            />
                                        </div>
                                    )}
                                    <div className="about-card__education-content">
                                        <h3>{edu.place}</h3>
                                        <div className="about-card__meta">{edu.years} • {edu.degree}</div>
                                        <div className="about-card__desc">{edu.specialty}</div>
                                        {edu.link && (
                                            <div className="about-card__link-hint">
                                                <span>Cliquez pour visiter le site →</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    {selectedCategory === "experience" &&
                        data.categories.experience.map((exp, index) => (
                            <div 
                                key={index} 
                                className={`about-card${exp.link ? ' about-card--clickable' : ''}`}
                                onClick={exp.link ? () => window.open(exp.link, '_blank', 'noopener,noreferrer') : undefined}
                                style={exp.link ? { cursor: 'pointer' } : {}}
                            >
                                <div className="about-card__experience-header">
                                    {exp.icon && (
                                        <div className="about-card__experience-icon">
                                            <img 
                                                src={`/${exp.icon}`} 
                                                alt={`${exp.company} logo`}
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                }}
                                            />
                                        </div>
                                    )}
                                    <div className="about-card__experience-content">
                                        <h3>{exp.company}</h3>
                                        <div className="about-card__meta">{exp.role} ({exp.years})</div>
                                        <ul className="about-card__list">
                                            {exp.description.map((desc, i) => <li key={i}>{desc}</li>)}
                                        </ul>
                                        {exp.link && (
                                            <div className="about-card__link-hint">
                                                <span>Cliquez pour visiter le site →</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    {selectedCategory === "skills" && (
                        <div className="about-skills">
                            {(() => {
                                // Group skills by category
                                const skillsByCategory = data.categories.skills.reduce((acc, skill) => {
                                    if (!acc[skill.category]) {
                                        acc[skill.category] = [];
                                    }
                                    acc[skill.category].push(skill);
                                    return acc;
                                }, {});

                                // Category display names
                                const categoryNames = {
                                    frontend: "Frontend",
                                    backend: "Backend", 
                                    database: "Database",
                                    devops: "DevOps",
                                    réseau: "Network",
                                    sécurité: "Security"
                                };

                                return Object.entries(skillsByCategory).map(([category, skills]) => (
                                    <div key={category} className="about-skills-category">
                                        <h3 className="about-skills-category-title">
                                            {categoryNames[category] || category}
                                        </h3>
                                        <div className="about-skills-grid">
                                            {skills.map((skill, index) => (
                                                <div key={index} className="about-card about-card--skill">
                                                    <div className="about-card__skill-header">
                                                        {renderSkillIcon(skill.icon)}
                                                        <div className="about-card__skill-title">{skill.technology}</div>
                                                    </div>
                                                    <div className="about-card__skill-desc">{skill.description}</div>
                                                    <div className="about-card__skill-level">
                                                        {[...Array(5)].map((_, i) => (
                                                            <span key={i} className={`about-card__dot${i < skill.level ? ' about-card__dot--active' : ''}`}></span>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ));
                            })()}
                        </div>
                    )}
                    {selectedCategory === "biography" && <div className="about-card about-card--bio">{data.categories.biography || data.bio}</div>}
                </div>
            </div>
        </section>
    </div>
    )
};


export default About;