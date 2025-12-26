import { motion } from 'framer-motion';
import {
    SiTerraform, SiDocker, SiKubernetes, SiJenkins,
    SiArgo, SiPython, SiGnubash, SiPrometheus, SiGrafana,
    SiGit, SiGithub, SiLinux
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import Card from '../../components/Card/Card';
import './Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Cloud & DevOps',
            skills: [
                { name: 'AWS', icon: <FaAws />, items: ['EC2', 'S3', 'VPC', 'IAM', 'RDS', 'ELB', 'ASG', 'Lambda', 'EKS'] },
                { name: 'Terraform', icon: <SiTerraform /> },
                { name: 'Docker', icon: <SiDocker /> },
                { name: 'Kubernetes', icon: <SiKubernetes />, items: ['EKS', 'KOPS'] },
                { name: 'Jenkins', icon: <SiJenkins /> },
                { name: 'ArgoCD', icon: <SiArgo /> },
                { name: 'Nexus', icon: <FaAws /> }
            ]
        },
        {
            title: 'Programming & Scripting',
            skills: [
                { name: 'Python', icon: <SiPython /> },
                { name: 'Bash', icon: <SiGnubash /> }
            ]
        },
        {
            title: 'Monitoring',
            skills: [
                { name: 'Prometheus', icon: <SiPrometheus /> },
                { name: 'Grafana', icon: <SiGrafana /> },
                { name: 'CloudWatch', icon: <FaAws /> }
            ]
        },
        {
            title: 'Tools',
            skills: [
                { name: 'Git', icon: <SiGit /> },
                { name: 'GitHub', icon: <SiGithub /> },
                { name: 'Linux / Ubuntu', icon: <SiLinux /> }
            ]
        }
    ];

    return (
        <section id="skills" className="section skills">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Skills & Technologies</h2>
                </motion.div>

                <div className="skills-grid">
                    {skillCategories.map((category, categoryIndex) => (
                        <Card key={categoryIndex} delay={categoryIndex * 0.1}>
                            <h3 className="skill-category-title">{category.title}</h3>
                            <div className="skills-list">
                                {category.skills.map((skill, skillIndex) => (
                                    <motion.div
                                        key={skillIndex}
                                        className="skill-item"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                                        whileHover={{ scale: 1.05 }}
                                    >
                                        <div className="skill-icon">{skill.icon}</div>
                                        <div className="skill-info">
                                            <div className="skill-name">{skill.name}</div>
                                            {skill.items && (
                                                <div className="skill-items">
                                                    {skill.items.join(', ')}
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
