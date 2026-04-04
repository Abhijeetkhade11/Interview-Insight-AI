import React from 'react';
import { useNavigate } from 'react-router';
import { useInterview } from '../hooks/useInterview';
import Navbar from '../../auth/components/navbar';
import { Search, Calendar, ChevronRight, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import '../style/history.scss';

const History = () => {
    const { reports, loading } = useInterview();
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    if (loading) {
        return (
            <main className='loading-screen'>
                <h1>Fetching your history...</h1>
            </main>
        )
    }

    return (
        <div className="history-page">
            <Navbar />

            <motion.main
                className="history-content"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <motion.header className="history-header" variants={itemVariants}>
                    <div className="header-text">
                        <h1>Your <span className="highlight">Interview Journey</span></h1>
                        <p>Track your progress across all past assessments and practice calls.</p>
                    </div>
                </motion.header>

                <motion.div className="history-filters" variants={itemVariants}>
                    <div className="search-bar">
                        <Search size={18} />
                        <input type="text" placeholder="Search positions, dates..." />
                    </div>
                    <button className="filter-button">
                        <Filter size={18} />
                        <span>Filters</span>
                    </button>
                    <button className="sort-button">
                        <span>Newest First</span>
                    </button>
                </motion.div>

                <motion.section className="history-list" variants={itemVariants}>
                    {reports.length > 0 ? (
                        reports.map((report) => (
                            <div key={report._id} className="history-item" onClick={() => navigate(`/interview/${report._id}`)}>
                                <div className="item-main">
                                    <div className="item-icon">
                                        <Calendar size={24} />
                                    </div>
                                    <div className="item-details">
                                        <h3>{report.title || 'Untitled Position'}</h3>
                                        <div className="item-meta">
                                            <span>Generated: {new Date(report.createdAt).toLocaleDateString()}</span>
                                            <span className="dot">•</span>
                                            <span>{report?.technicalQuestions?.length} Tech Qs</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="item-stats">
                                    <div className="item-score">
                                        <span className="score-label">Match Score</span>
                                        <span className={`score-value ${report?.matchScore >= 80 ? 'high' : 'mid'}`}>{report?.matchScore}%</span>
                                    </div>
                                    <div className="item-action">
                                        <button className="practice-btn" onClick={(e) => { e.stopPropagation(); navigate(`/practice/${report._id}`); }}>
                                            Practice Now
                                        </button>
                                        <ChevronRight size={20} className="arrow" />
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="empty-state">
                            <p>No history found. Try creating your first interview plan!</p>
                            <button onClick={() => navigate('/create')}>Create Plan</button>
                        </div>
                    )}
                </motion.section>
            </motion.main>
        </div>
    );
};

export default History;
