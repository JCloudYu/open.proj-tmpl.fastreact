import React from 'react';

interface SystemStatus {
	name: string;
	status: 'online' | 'offline' | 'warning';
	uptime: string;
	responseTime: number;
	lastCheck: string;
}

interface ServiceCardProps {
	system: SystemStatus;
	loading: boolean;
	onRefresh: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ system, loading, onRefresh }) => {
	const getStatusIcon = (status: string) => {
		switch (status) {
			case 'online':
				return (
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
						<path d="M8 12L11 15L16 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
				);
			case 'warning':
				return (
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M10.29 3.86L1.82 18A2 2 0 0 0 3.64 21H20.36A2 2 0 0 0 22.18 18L13.71 3.86A2 2 0 0 0 10.29 3.86Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
						<line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
						<line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
				);
			case 'offline':
				return (
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
						<line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
						<line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
				);
			default:
				return null;
		}
	};

	return (
		<div className="service-card">
			<div className="service-header">
				<div className={`service-status ${system.status}`}>
					{getStatusIcon(system.status)}
				</div>
				<h3 className="service-name">{system.name}</h3>
			</div>
			
			<div className="service-details">
				<div className="detail-item">
					<span className="detail-label">運行時間</span>
					<span className="detail-value">{system.uptime}</span>
				</div>
				<div className="detail-item">
					<span className="detail-label">響應時間</span>
					<span className="detail-value">
						{system.name.includes('SSE') ? '持續連接' : `${system.responseTime}ms`}
					</span>
				</div>
				<div className="detail-item">
					<span className="detail-label">最後檢查</span>
					<span className="detail-value">{system.lastCheck}</span>
				</div>
			</div>

			<div className="service-actions">
				<button 
					className="btn-secondary"
					onClick={onRefresh}
					disabled={loading}
				>
					重新檢查
				</button>
			</div>
		</div>
	);
};

export default ServiceCard; 