import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './views/Home';
import Status from './views/Status';
import Navigation from './components/layout/Navigation';
import Sidebar from './components/layout/Sidebar';

const App: React.FC = () => {
	return (
		<div className="app">
			<Navigation />
			<div className="app-container">
				<Sidebar />
				<main className="main-content">
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/status" element={<Status />} />
					</Routes>
				</main>
			</div>
		</div>
	);
};

export default App; 