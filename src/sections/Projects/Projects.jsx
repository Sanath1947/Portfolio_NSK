import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import Card from '../../components/Card/Card';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'CI/CD Automation with Jenkins, Docker & Kubernetes',
            description: 'Built end-to-end CI/CD pipelines automating build, test, and deployment processes for containerized applications on Kubernetes clusters.',
            techStack: ['Jenkins', 'Docker', 'Kubernetes', 'Git', 'Nexus'],
            github: '#'
        },
        {
            title: 'GitOps Deployment using ArgoCD',
            description: 'Implemented GitOps workflows with ArgoCD for declarative, version-controlled Kubernetes deployments ensuring consistency and reliability.',
            techStack: ['ArgoCD', 'Kubernetes', 'Git', 'Helm'],
            github: '#'
        },
        {
            title: 'AWS Infrastructure Automation with Terraform',
            description: 'Designed and provisioned scalable AWS infrastructure as code using Terraform, including VPC, EC2, RDS, and load balancers.',
            techStack: ['Terraform', 'AWS', 'VPC', 'EC2', 'RDS', 'ELB'],
            github: '#'
        },
        {
            title: 'Monitoring Stack using Prometheus & Grafana',
            description: 'Deployed comprehensive monitoring solution with Prometheus for metrics collection and Grafana for visualization and alerting.',
            techStack: ['Prometheus', 'Grafana', 'Kubernetes', 'AlertManager'],
            github: '#'
        },
        {
            title: 'React App Deployment using AWS CodePipeline',
            description: 'Automated React application deployment pipeline using AWS CodePipeline, CodeBuild, and S3 with CloudFront distribution.',
            techStack: ['AWS CodePipeline', 'CodeBuild', 'S3', 'CloudFront', 'React'],
            github: '#'
        }
    ];

    return (
        <section id="projects" className="section projects">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Featured Projects</h2>
                </motion.div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <Card key={index} delay={index * 0.1}>
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                <div className="project-tech">
                                    {project.techStack.map((tech, techIndex) => (
                                        <span key={techIndex} className="tech-badge">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="project-links">
                                    <a
                                        href={project.github}
                                        className="project-link"
                                        aria-label="View on GitHub"
                                    >
                                        <FiGithub />
                                        <span>GitHub</span>
                                    </a>
                                    <a
                                        href="#"
                                        className="project-link"
                                        aria-label="View live demo"
                                    >
                                        <FiExternalLink />
                                        <span>Demo</span>
                                    </a>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
