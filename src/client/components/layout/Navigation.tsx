import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
	const location = useLocation();

	return (
		<nav className="navigation">
			<div className="nav-container">
				<div className="nav-brand">
					<div className="brand-logo">
						<div className="logo-icon">
							<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								<path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								<path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</div>
						<span className="brand-text">FastReact</span>
					</div>
				</div>
				
				<div className="nav-menu">
					<Link 
						to="/" 
						className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
					>
						<span className="nav-icon">
							<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								<polyline points="9,22 9,12 15,12 15,22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</span>
						儀表板
					</Link>
					<Link 
						to="/status" 
						className={`nav-link ${location.pathname === '/status' ? 'active' : ''}`}
					>
						<span className="nav-icon">
							<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</span>
						系統狀態
					</Link>
				</div>

				<div className="nav-actions">
					<div className="status-indicator">
						<div className="status-dot online"></div>
						<span className="status-text">系統運行中</span>
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navigation; 