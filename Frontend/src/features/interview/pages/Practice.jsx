import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useAuth } from '../../auth/hooks/useAuth';
import { useInterview } from '../hooks/useInterview';
import Navbar from '../../auth/components/navbar';
import { vapiService } from '../services/vapi.service';
import { Mic, MicOff, PhoneOff, Play, Info, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import '../style/practice.scss';

const VAPI_PUBLIC_KEY = import.meta.env.VITE_VAPI_PUBLIC_KEY;
const VAPI_ASSISTANT_ID = import.meta.env.VITE_VAPI_ASSISTANT_ID;

const isConfigured = 
    VAPI_PUBLIC_KEY && VAPI_PUBLIC_KEY !== 'your_public_key_here' && 
    VAPI_ASSISTANT_ID && VAPI_ASSISTANT_ID !== 'your_assistant_id_here';

const Practice = () => {
    const { interviewId } = useParams();
    const { report, getReportById } = useInterview();
    const { user } = useAuth();
    const navigate = useNavigate();
    
    const [isConnecting, setIsConnecting] = useState(false);
    const [isConnected, setIsConnected] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [callStatus, setCallStatus] = useState('idle'); // idle, connecting, active, ended
    const [volumeLevel, setVolumeLevel] = useState(0);

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId);
        }
    }, [interviewId]);

    useEffect(() => {
        const vapi = vapiService.init();
        if (!vapi) return;

        vapiService.on('call-start', () => {
            setIsConnected(true);
            setIsConnecting(false);
            setCallStatus('active');
        });

        vapiService.on('call-end', () => {
            setIsConnected(false);
            setIsConnecting(false);
            setCallStatus('ended');
        });

        vapiService.on('volume-level', (level) => {
            setVolumeLevel(level);
        });

        vapiService.on('error', (error) => {
            console.error('Vapi Error:', error);
            setIsConnecting(false);
            setCallStatus('idle');
        });

        return () => {
            vapiService.stop();
        };
    }, []);

    const startCall = () => {
        if (!report) return;
        setIsConnecting(true);
        setCallStatus('connecting');

        // Temporarily simplified for debugging 400 error
        vapiService.start(VAPI_ASSISTANT_ID);
    };

    const endCall = () => {
        vapiService.stop();
    };

    const toggleMute = () => {
        const newMuteState = !isMuted;
        vapiService.setMuted(newMuteState);
        setIsMuted(newMuteState);
    };

    if (!report) return <div className="loading">Loading Interview Context...</div>;

    return (
        <div className="practice-page">
            <Navbar />
            
            <motion.main 
                className="practice-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                <header className="practice-header">
                    <div className="interview-info">
                        <h1>Practice Session: <span className="highlight">{report.title}</span></h1>
                        <p>A 5-10 minute AI-driven interview call based on your generated plan.</p>
                    </div>
                </header>

                <div className="room-layout">
                    <div className="vapi-visualizer">
                        <div className="ai-avatar">
                            <motion.div 
                                className="avatar-ring"
                                animate={{
                                    scale: isConnected ? [1, 1.2 + volumeLevel * 2, 1] : 1,
                                    opacity: isConnected ? [0.3, 0.6, 0.3] : 0.2,
                                }}
                                transition={{
                                    duration: 0.5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            />
                            <div className="avatar-core">
                                <span className="ai-initial">AI</span>
                            </div>
                        </div>
                        
                        <div className="status-badge">
                            {callStatus === 'idle' && <span className="status-idle"><Info size={14} /> Ready to start</span>}
                            {callStatus === 'connecting' && <span className="status-connecting">Connecting...</span>}
                            {callStatus === 'active' && <span className="status-active"><CheckCircle2 size={14} /> Live Call</span>}
                            {callStatus === 'ended' && <span className="status-ended">Interview Completed</span>}
                        </div>
                        
                        <AnimatePresence>
                            {isConnected && (
                                <motion.div 
                                    className="waveform"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                >
                                    {[...Array(20)].map((_, i) => (
                                        <motion.div 
                                            key={i}
                                            className="wave-bar"
                                            animate={{
                                                height: [10, 10 + (Math.random() * 50 * volumeLevel), 10]
                                            }}
                                            transition={{
                                                duration: 0.2,
                                                repeat: Infinity,
                                                delay: i * 0.03
                                            }}
                                        />
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="vapi-controls">
                        {!isConfigured ? (
                            <div className="warning-config">
                                <AlertCircle size={24} color="#f59e0b" />
                                <p>Vapi is not configured. Please add your <strong>API Keys</strong> to the <code>.env</code> file.</p>
                                <button className="secondary-btn" onClick={() => navigate('/history')}>Back to History</button>
                            </div>
                        ) : callStatus === 'idle' && (
                            <button className="start-btn" onClick={startCall}>
                                <Play size={24} />
                                <span>Start Interaction</span>
                            </button>
                        )}
                        
                        {(callStatus === 'active' || callStatus === 'connecting') && (
                            <div className="active-controls">
                                <button className={`control-btn ${isMuted ? 'muted' : ''}`} onClick={toggleMute}>
                                    {isMuted ? <MicOff /> : <Mic />}
                                </button>
                                <button className="end-btn" onClick={endCall}>
                                    <PhoneOff />
                                    <span>End Call</span>
                                </button>
                            </div>
                        )}

                        {callStatus === 'ended' && (
                            <motion.div 
                                className="ended-screen"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <CheckCircle2 size={48} color="#10b981" />
                                <h3>Great Job!</h3>
                                <p>Your interview practice is complete.</p>
                                <div className="ended-actions">
                                    <button className="secondary-btn" onClick={() => navigate(`/interview/${interviewId}`)}>
                                        Back to Report
                                    </button>
                                    <button className="primary-btn" onClick={() => setCallStatus('idle')}>
                                        Try Again
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>

                <aside className="practice-tips">
                    <h3>Tips for your call</h3>
                    <ul>
                        <li><AlertCircle size={14} /> Speak clearly and at a moderate pace.</li>
                        <li><AlertCircle size={14} /> Treat this as a real interview for best results.</li>
                        <li><AlertCircle size={14} /> The AI will ask questions from your roadmap.</li>
                    </ul>
                </aside>
            </motion.main>
        </div>
    );
};

export default Practice;
