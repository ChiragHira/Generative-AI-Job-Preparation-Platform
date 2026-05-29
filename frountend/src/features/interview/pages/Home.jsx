import React,{useState,useRef,useEffect} from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from 'react-router'
import { getAllInterviewReports } from "../services/interview.api";

const Home = () => {

   

    const { loading, generateReport,reports } = useInterview()
    const [ fetchedReports, setFetchedReports ] = useState(null)
    const [ jobDescription, setJobDescription ] = useState("")
    const [ selfDescription, setSelfDescription ] = useState("")
    const [resumeFileName, setResumeFileName] = useState("")
    const resumeInputRef = useRef()

     const navigate = useNavigate()

    const handleGenerateReport = async () => {
         const resumeFile = resumeInputRef.current.files[0]

         if (!resumeFile) {
             alert("Please upload a resume PDF before generating the report.")
             return
         }

         const data = await generateReport({ jobDescription, selfDescription, resumeFile })
    
         if (data && data._id) {
             try {
                 localStorage.setItem("lastInterviewReport", JSON.stringify(data))
             } catch (e) {}
             navigate(`/interview/${data._id}`)
         } else {
             alert("Failed to generate report. Please try again.")
         }
     }

    useEffect(() => {
        let mounted = true
        ;(async () => {
            try {
                const data = await getAllInterviewReports()
                const list = Array.isArray(data)
                    ? data
                    : Array.isArray(data?.interviewReports)
                        ? data.interviewReports
                        : Array.isArray(data?.reports)
                            ? data.reports
                            : []
                if (mounted) setFetchedReports(list)
            } catch (e) {
                console.error('Failed to fetch reports', e)
            }
        })()

        return () => { mounted = false }
    }, [])

    const [activeView, setActiveView] = useState('dashboard')
    const displayReports = fetchedReports ?? reports
        if (loading) {
            return (
                <main className='loading-screen'>
                    <h1>Loading your interview plan...</h1>
                </main>
            )
        }


    return (
        <main className="home">
            <div className="home-shell">
                <header className="home-header">
                    <div className="home-title">AI Interview Studio</div>
                    <nav className="home-nav">
                        <button className={`nav-btn ${activeView==='dashboard'? 'active': ''}`} onClick={()=>setActiveView('dashboard')}>Dashboard</button>
                        <button className={`nav-btn ${activeView==='reports'? 'active': ''}`} onClick={()=>setActiveView('reports')}>Reports</button>
                        <button className={`nav-btn ${activeView==='settings'? 'active': ''}`} onClick={()=>setActiveView('settings')}>Settings</button>
                    </nav>
                </header>

                {activeView === 'reports' ? (
                    <div className="reports-view panel-card">
                        <div className="reports-header">All Reports</div>
                        <div className="reports-grid">
                            {Array.isArray(displayReports) && displayReports.length ? (
                                displayReports.map((r) => (
                                    <div key={r._id || r.id} className="report-card">
                                        <div className="report-card-body">
                                            <div className="report-title">{r.title || r.jobTitle || `Report ${r._id || r.id}`}</div>
                                            <div className="report-date">{(r.createdAt || r.date || '').slice(0,10)}</div>
                                            <div className="report-snippet">Score: <span className={`report-score ${ (r.score||0) >= 70 ? 'good' : (r.score||0) >=50 ? 'avg' : 'bad'}`}>{r.score || '-'}</span></div>
                                        </div>
                                        <div className="report-card-actions">
                                            <button className="button" onClick={() => navigate(`/interview/${r._id || r.id}`)}>Open</button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="empty">No reports yet — generate one to see it here.</div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="interview-input-group">
                    <div className="left panel-card">
                        <div className="panel-header">
                            <div>
                                <p className="panel-kicker">Job Details</p>
                                <h2>Job Description</h2>
                            </div>
                        </div>
                        <label htmlFor="jobDescription">Paste the job requirements here</label>
                        <textarea onChange={(e)=>{setJobDescription(e.target.value)}} name="jobDescription" id="jobDescription" placeholder="Enter Job Description.."></textarea>
                    </div>

                    <div className="right panel-card">
                        <div className="panel-header">
                            <div>
                                <p className="panel-kicker">Candidate Profile</p>
                                <h2>Resume & Self Summary</h2>
                            </div>
                        </div>

                        <div className="input-group">
                            <p>Resume <small className="highlight" >(User resume and self description together for better result)</small></p>
                            <label className="file-label" htmlFor="resume">{resumeFileName ? `Resume: ${resumeFileName}` : "Upload Resume"}</label>
                            <input ref={resumeInputRef} hidden type="file" name="resume" id="resume" accept=".pdf" onChange={(e) => {
                                const file = e.target.files[0]
                                if (file) setResumeFileName(file.name)
                            }}></input>
                        </div>

                        <div className="input-group">
                            <label htmlFor="selfDescription">Self Description</label>
                            <textarea className="self-description" onChange={(e)=>{setSelfDescription(e.target.value)}} type="text" name="selfDescription" id="selfDescription" placeholder="Describe yourself in few words"></textarea>
                        </div>

                        <div className="controls-row">
                            <button onClick={handleGenerateReport} className="button primary-button">Generate Interview Report</button>
                        </div>

                    </div>
                </div>
                )}

                <footer className="home-footer">
                    <div>© 2026 AI Interview Studio</div>
                    <div className="footer-links">
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                        <a href="#">Contact</a>
                    </div>
                </footer>
            </div>
        </main>
    );
};

export default Home;
