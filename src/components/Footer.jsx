import './Footer.css'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-left">
                    <span className="footer-logo">ZA</span>
                </div>
                <div className="footer-center">
                    <div className="footer-links">
                        <a href="#hero">Home</a>
                        <a href="#identity">Identity</a>
                        <a href="#works">Works</a>
                    </div>
                </div>
                <div className="footer-right">
                    <p>© 2026 All Rights Reserved</p>
                </div>
            </div>
        </footer>
    )
}
