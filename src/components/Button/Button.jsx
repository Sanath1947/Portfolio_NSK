import './Button.css';

const Button = ({ children, variant = 'primary', onClick, href, download, icon }) => {
    const className = `btn btn-${variant}`;

    if (href) {
        return (
            <a
                href={href}
                className={className}
                download={download}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
                {icon && <span className="btn-icon">{icon}</span>}
                {children}
            </a>
        );
    }

    return (
        <button className={className} onClick={onClick}>
            {icon && <span className="btn-icon">{icon}</span>}
            {children}
        </button>
    );
};

export default Button;
