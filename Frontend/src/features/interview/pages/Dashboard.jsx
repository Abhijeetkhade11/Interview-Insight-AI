import React from 'react';
import { useNavigate } from 'react-router';
import { useInterview } from '../hooks/useInterview';
import Navbar from '../../auth/components/navbar';
import { PlusCircle, History, PlayCircle, Star, Clock, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import '../style/dashboard.scss';
import { useAuth } from '../../auth/hooks/useAuth';

const Dashboard = () => {
    const { reports, loading } = useInterview();
    const { user } = useAuth()
    const navigate = useNavigate();

    const stats = [
        { label: 'Total Scans', value: reports.length, icon: <History size={20} />, color: '#ff2d78' },
        { label: 'Avg Match', value: reports.length ? Math.round(reports.reduce((acc, curr) => acc + curr.matchScore, 0) / reports.length) + '%' : '0%', icon: <Star size={20} />, color: '#4a90e2' },
        { label: 'Ready to Practice', value: reports.length, icon: <PlayCircle size={20} />, color: '#10b981' },
    ];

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
                <h1>Loading Dashboard...</h1>
            </main>
        )
    }

    return (
        <div className="dashboard-page">
            <Navbar />

            <motion.main
                className="dashboard-content"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <motion.header className="dashboard-header" variants={itemVariants}>
                    <div className="header-text">
                        <h1>Welcome back <span className="highlight">{user?.username}</span></h1>
                        <p>Master your next interview with AI-powered insights and voice practice.</p>
                    </div>
                    <button className="cta-button" onClick={() => navigate('/create')}>
                        <PlusCircle size={20} />
                        New Assessment
                    </button>
                </motion.header>

                <motion.section className="stats-grid" variants={itemVariants}>
                    {stats.map((stat, i) => (
                        <div key={i} className="stat-card">
                            <div className="stat-icon" style={{ color: stat.color, backgroundColor: `${stat.color}15` }}>
                                {stat.icon}
                            </div>
                            <div className="stat-info">
                                <span className="stat-label">{stat.label}</span>
                                <span className="stat-value">{stat.value}</span>
                            </div>
                        </div>
                    ))}
                </motion.section>

                <div className="dashboard-grid">
                    <motion.section className="recent-activity" variants={itemVariants}>
                        <div className="section-header">
                            <h2>Recent Interview Plans</h2>
                            <button className="text-button" onClick={() => navigate('/history')}>View All</button>
                        </div>

                        <div className="plans-list">
                            {reports.length > 0 ? (
                                reports.slice(0, 3).map((report) => (
                                    <div key={report._id} className="plan-item" onClick={() => navigate(`/interview/${report._id}`)}>
                                        <div className="plan-info">
                                            <h3>{report.title || 'Untitled Position'}</h3>
                                            <p><Clock size={12} /> {new Date(report.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <div className="plan-score">
                                            <span className={`score-badge ${report.matchScore >= 80 ? 'high' : 'mid'}`}>
                                                {report.matchScore}% Match
                                            </span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="empty-state">
                                    <p>No interview plans generated yet.</p>
                                    <button onClick={() => navigate('/create')}>Create your first plan</button>
                                </div>
                            )}
                        </div>
                    </motion.section>

                    <motion.section className="quick-actions" variants={itemVariants}>
                        <h2>Go Beyond Planning</h2>
                        <div className="actions-card">
                            <div className="action-item">
                                <div className="action-icon"><Trophy size={24} /></div>
                                <div className="action-text">
                                    <h3>Voice Practice</h3>
                                    <p>Conduct a 10-minute AI call based on your latest plan.</p>
                                </div>
                                <button className="mini-cta" onClick={() => reports.length > 0 ? navigate(`/practice/${reports[0]._id}`) : navigate('/create')}>
                                    Start Call
                                </button>
                            </div>
                            <div className="action-divider" />
                            <div className="action-item">
                                <div className="action-icon" style={{ backgroundColor: '#4a90e220', color: '#4a90e2' }}><Star size={24} /></div>
                                <div className="action-text">
                                    <h3>Skill Analysis</h3>
                                    <p>Identify and bridge your technical skill gaps.</p>
                                </div>
                                <button className="mini-cta secondary" onClick={() => reports.length > 0 ? navigate(`/interview/${reports[0]?._id}`) : navigate('/create')}>
                                    Analyze
                                </button>
                            </div>
                        </div>
                    </motion.section>
                </div>
            </motion.main>
        </div>
    );
};

export default Dashboard;
