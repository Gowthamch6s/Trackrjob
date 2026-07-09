import React, { useState, useEffect } from 'react';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchApplications = async (showLoadingState = false) => {
    if (showLoadingState) setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://127.0.0.1:5000/api/applications');
      const jsonPayload = await response.json();
      
      // Smart Defensive Mapping Layer to ensure data always extracts correctly
      if (jsonPayload && jsonPayload.data && Array.isArray(jsonPayload.data)) {
        setApplications(jsonPayload.data);
      } else if (Array.isArray(jsonPayload)) {
        setApplications(jsonPayload);
      } else if (jsonPayload && jsonPayload.rows && Array.isArray(jsonPayload.rows)) {
        setApplications(jsonPayload.rows);
      } else {
        setError('Data registry received an unmappable payload schema.');
      }
    } catch (err) {
      console.error("Fetch operational error:", err);
      setError('Unable to connect to the backend registry server.');
    } finally {
      if (showLoadingState) setLoading(false);
    }
  };

  // ⚡ REAL-TIME AUTOMATIC BACKGROUND SYNC TIMELOOP
  useEffect(() => {
    // 1. Run an immediate check on page load
    fetchApplications(true);

    // 2. Silently pull from database every 3 seconds in the background
    const syncInterval = setInterval(() => {
      fetchApplications(false); 
    }, 3000);

    return () => clearInterval(syncInterval);
  }, []);

  // --- PREMIUM INLINE STYLES ---
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      color: '#1f2937',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      paddingBottom: '40px'
    },
    header: {
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid #e5e7eb',
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
    },
    headerContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 24px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    logoSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    logoIcon: {
      backgroundColor: '#1a73e8',
      color: '#ffffff',
      padding: '8px 12px',
      borderRadius: '10px',
      fontWeight: 'bold',
      fontSize: '14px',
      boxShadow: '0 2px 4px rgba(26, 115, 232, 0.2)'
    },
    logoText: {
      fontSize: '18px',
      fontWeight: 700,
      letterSpacing: '-0.5px',
      color: '#202124'
    },
    refreshBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '14px',
      fontWeight: 500,
      color: '#1a73e8',
      backgroundColor: '#ffffff',
      border: '1px solid #dadce0',
      padding: '8px 16px',
      borderRadius: '100px',
      cursor: 'pointer',
      boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
      transition: 'background-color 0.2s ease'
    },
    workspace: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '40px 24px'
    },
    titleBlock: {
      marginBottom: '32px'
    },
    mainTitle: {
      fontSize: '28px',
      fontWeight: 800,
      color: '#202124',
      margin: 0,
      letterSpacing: '-0.5px'
    },
    subtitle: {
      fontSize: '14px',
      color: '#5f6368',
      marginTop: '4px',
      margin: 0
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
      gap: '24px'
    },
    card: {
      backgroundColor: '#ffffff',
      border: '1px solid #e0e0e0',
      borderRadius: '16px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      minHeight: '220px'
    },
    badgeRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px'
    },
    platformBadge: {
      fontSize: '11px',
      fontWeight: 600,
      color: '#1a73e8',
      backgroundColor: '#e8f0fe',
      padding: '4px 10px',
      borderRadius: '6px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    dateText: {
      fontSize: '11px',
      color: '#80868b'
    },
    jobTitle: {
      fontSize: '18px',
      fontWeight: 700,
      color: '#202124',
      margin: '0 0 4px 0',
      lineHeight: '1.3'
    },
    companyName: {
      fontSize: '14px',
      fontWeight: 500,
      color: '#5f6368',
      margin: '0 0 12px 0'
    },
    locationRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '12px',
      color: '#5f6368',
      marginBottom: '16px'
    },
    description: {
      fontSize: '12px',
      color: '#5f6368',
      lineHeight: '1.6',
      borderTop: '1px solid #f1f3f4',
      paddingTop: '12px',
      margin: '12px 0 0 0',
      display: '-webkit-box',
      WebkitLineClamp: 3,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    },
    cardFooter: {
      marginTop: '20px',
      paddingTop: '16px',
      borderTop: '1px solid #f1f3f4',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    statusIndicator: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '12px',
      fontWeight: 600,
      color: '#137333',
      backgroundColor: '#e6f4ea',
      padding: '4px 10px',
      borderRadius: '6px'
    },
    viewLink: {
      fontSize: '12px',
      fontWeight: 600,
      color: '#1a73e8',
      textDecoration: 'none',
      backgroundColor: '#f8f9fa',
      padding: '6px 12px',
      borderRadius: '8px',
      border: '1px solid #dadce0',
      transition: 'background-color 0.15s ease'
    }
  };

  return (
    <div style={styles.container}>
      {/* Premium Navigation Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logoSection}>
            <div style={styles.logoIcon}>TJ</div>
            <span style={styles.logoText}>TrackrJob Dash</span>
          </div>
          
          <button 
            onClick={() => fetchApplications(true)}
            disabled={loading}
            style={styles.refreshBtn}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f8f9fa'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; }}
          >
            {loading ? 'Updating Registry...' : '🔄 Refresh Registry'}
          </button>
        </div>
      </header>

      {/* Workspace Area */}
      <main style={styles.workspace}>
        <div style={styles.titleBlock}>
          <h1 style={styles.mainTitle}>Application Pipeline</h1>
          <p style={styles.subtitle}>Audit your system synchronization registry files in real-time.</p>
        </div>

        {error && (
          <div style={{ padding: '16px', backgroundColor: '#fce8e6', color: '#c5221f', borderRadius: '8px', marginBottom: '24px', fontSize: '14px' }}>
            {error}
          </div>
        )}

        {/* Dashboard Grid View Matrix */}
        <div style={styles.grid}>
          {applications.map((app) => (
            <div 
              key={app.id} 
              style={styles.card}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
              }}
            >
              <div>
                <div style={styles.badgeRow}>
                  <span style={styles.platformBadge}>{app.platform || 'LinkedIn'}</span>
                  <span style={styles.dateText}>
                    {app.created_at ? new Date(app.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'Active'}
                  </span>
                </div>

                <h2 style={styles.jobTitle}>{app.job_title}</h2>
                <p style={styles.companyName}>{app.company_name}</p>

                <div style={styles.locationRow}>
                  📍 {app.location || 'Remote/Onsite'}
                </div>

                {app.job_description && (
                  <p style={styles.description}>{app.job_description}</p>
                )}
              </div>

              <div style={styles.cardFooter}>
                <div style={styles.statusIndicator}>
                  ● Tracked
                </div>

                {app.job_url && (
                  <a 
                    href={app.job_url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    style={styles.viewLink}
                  >
                    View Source ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}