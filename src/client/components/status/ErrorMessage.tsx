import React from 'react';

interface ErrorMessageProps {
	error: string | null;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ error }) => {
	if (!error) {
		return null;
	}

	return (
		<div className="error-message">
			<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
				<circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
				<line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
				<line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
			</svg>
			<span>{error}</span>
		</div>
	);
};

export default ErrorMessage; 