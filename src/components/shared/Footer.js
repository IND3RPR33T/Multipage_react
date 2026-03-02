import React from 'react';

function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="footer" data-testid="footer">
            <div className="footer-brand">⚡ ReactApp</div>
            <p>© {year} ReactApp. Built with React & React Router. All rights reserved.</p>
        </footer>
    );
}

export default Footer;
