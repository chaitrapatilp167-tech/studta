import React from 'react'

function App() {
  const stages = [
    {
      title: 'Stage 1 · Audit',
      heading: '1-on-1 Counselor Advisory',
      description: 'Lead counselor Suresh Kannan completed academic transcript auditing and shortlisted top target programs.',
      status: 'Audit Complete ✓',
      date: 'Jul 2026',
    },
    {
      title: 'Stage 2 · Offer',
      heading: 'ASU Official Offer Letter',
      description: "Admissions decision confirmed for MS Computer Science with $5,000 Dean's Merit Award.",
      status: 'Granted 🎉',
      date: '$5,000 Scholarship',
    },
    {
      title: 'Stage 3 · Visa Drill',
      heading: 'US Embassy F-1 Visa Prep',
      description: 'SEVIS I-20 documentation verified. Live mock interview scheduled for August 12.',
      status: 'Mock Drill Aug 12 📅',
      date: 'Pending',
    },
  ]

  const quickStats = [
    { icon: '🎯', value: '3', label: 'Applications Filed' },
    { icon: '🎉', value: 'ASU', label: 'Offer Issued' },
    { icon: '💰', value: '$5K', label: 'Scholarship / Year' },
    { icon: '📅', value: 'Aug 12', label: 'Next Deadline' },
  ]

  const campuses = [
    {
      name: 'Arizona State Univ',
      title: 'Campus Spotlight: Arizona State Univ',
      detail: 'Admissions decision issued on July 18. Scholarship of $5,000 Dean\'s Merit Award approved. Prepare I-20 deposit before August 10.',
      tag: 'Offer Issued 🎉',
    },
    {
      name: 'Northeastern Univ',
      title: 'Campus Spotlight: Northeastern Univ',
      detail: 'MS Data Analytics dossier submitted. Under faculty credential evaluation. Expected decision by August 5.',
      tag: 'Under Faculty Audit ⏳',
    },
    {
      name: 'Univ of Toronto',
      title: 'Campus Spotlight: Univ of Toronto',
      detail: 'Application status currently under pre-audit review with Canadian institutional compliance officers. Expected turnaround within 10 days.',
      tag: 'Pre-Audit Clearance 🇨🇦',
    },
  ]

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <header style={styles.header}>
          <div>
            <p style={styles.eyebrow}>Student Portal · Fall 2026 Admissions</p>
            <h1 style={styles.title}>Applicant Intake & Analytics Overview</h1>
          </div>
          <div style={styles.pill}>Role: Student</div>
        </header>

        <div style={styles.quickStatsGrid}>
          {quickStats.map((stat, index) => (
            <div key={index} style={styles.quickStatCard}>
              <span style={styles.quickStatIcon}>{stat.icon}</span>
              <div>
                <strong style={styles.quickStatValue}>{stat.value}</strong>
                <p style={styles.quickStatLabel}>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <section style={styles.heroCard}>
          <div style={styles.heroImageWrap}>
            <img
              src="/images/profile_student_avatar_1785303243602.jpg"
              alt="Applicant on campus"
              style={styles.heroImage}
            />
            <div style={styles.heroImageOverlay}>
              <p style={styles.heroImageName}>Arun Mathew</p>
              <p style={styles.heroImageRole}>MS Computer Science Applicant · Fall 2026</p>
            </div>
          </div>
          <div style={styles.heroTopRow}>
            <div>
              <p style={styles.sectionLabel}>Performance Analytics</p>
              <h2 style={styles.heroTitle}>Institutional Verified Overview</h2>
            </div>
            <div style={styles.progressBadge}>92% On-Track</div>
          </div>

          <p style={styles.heroText}>
            Your application file is undergoing institutional pre-audit clearance with lead counselor Suresh Kannan.
            Transcripts and SOP draft v3 have been submitted to ASU & Northeastern admissions committees.
          </p>

          <div style={styles.infoGrid}>
            <div style={styles.infoCard}>
              <p style={styles.infoLabel}>Primary Major</p>
              <strong style={styles.infoValue}>MS Computer Science</strong>
            </div>
            <div style={styles.infoCard}>
              <p style={styles.infoLabel}>Target Intake</p>
              <strong style={styles.infoValue}>Fall 2026 Intake</strong>
            </div>
            <div style={styles.infoCard}>
              <p style={styles.infoLabel}>IELTS Score</p>
              <strong style={styles.infoValue}>7.5 Overall Band</strong>
            </div>
            <div style={styles.infoCard}>
              <p style={styles.infoLabel}>Next Deadline</p>
              <strong style={styles.infoValue}>Aug 12 · Visa Mock</strong>
            </div>
          </div>

          <div style={styles.shieldBanner}>
            <span style={styles.shieldIcon}>🛡️</span>
            <div>
              <p style={styles.shieldTitle}>Application Progress Shield · 92% Protected</p>
              <p style={styles.shieldText}>
                Get instant alerts when your offer letters, scholarships & visa slots update.
              </p>
            </div>
          </div>
        </section>

        <section style={styles.sectionCard}>
          <div style={styles.sectionHeader}>
            <div>
              <p style={styles.sectionLabel}>Fall 2026 Admissions Performance Dossier</p>
              <h3 style={styles.sectionTitle}>Intake Status: Active</h3>
            </div>
            <div style={styles.metricStack}>
              <div style={styles.metricBox}>
                <div style={styles.metricValue}>3</div>
                <div style={styles.metricLabel}>Applications Filed</div>
              </div>
              <div style={styles.metricBox}>
                <div style={styles.metricValue}>1</div>
                <div style={styles.metricLabel}>Offer Issued</div>
              </div>
              <div style={styles.metricBox}>
                <div style={styles.metricValue}>$5K</div>
                <div style={styles.metricLabel}>Scholarship Granted</div>
              </div>
            </div>
          </div>

          <div style={styles.timelineGrid}>
            {stages.map((stage, index) => (
              <article key={index} style={styles.timelineCard}>
                <p style={styles.cardLabel}>{stage.title}</p>
                <h4 style={styles.timelineHeading}>{stage.heading}</h4>
                <p style={styles.timelineText}>{stage.description}</p>
                <div style={styles.timelineFooter}>
                  <span style={styles.statusChip}>{stage.status}</span>
                  <span style={styles.dateText}>{stage.date}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section style={styles.sectionCard}>
          <div style={styles.sectionHeader}>
            <div>
              <p style={styles.sectionLabel}>Campus Spotlight</p>
              <h3 style={styles.sectionTitle}>University Review Tracker</h3>
            </div>
          </div>

          <div style={styles.campusGrid}>
            {campuses.map((campus, index) => (
              <article key={index} style={styles.campusCard}>
                <p style={styles.cardLabel}>{campus.name}</p>
                <h4 style={styles.timelineHeading}>{campus.title}</h4>
                <p style={styles.timelineText}>{campus.detail}</p>
                <span style={styles.statusChip}>{campus.tag}</span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f4f7ff 0%, #eef4ff 100%)',
    padding: '24px',
    fontFamily: 'Inter, Arial, sans-serif',
    color: '#13203d',
  },
  shell: {
    maxWidth: '1280px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
  },
  eyebrow: {
    fontSize: '13px',
    fontWeight: 700,
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    color: '#4b6bfa',
    margin: '0 0 6px',
  },
  title: {
    margin: 0,
    fontSize: '28px',
    lineHeight: 1.25,
  },
  pill: {
    background: '#13203d',
    color: 'white',
    padding: '10px 14px',
    borderRadius: '999px',
    fontWeight: 600,
  },
  quickStatsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '12px',
  },
  quickStatCard: {
    background: 'white',
    borderRadius: '18px',
    padding: '14px 16px',
    border: '1px solid #e7ebf5',
    boxShadow: '0 12px 30px rgba(19, 32, 61, 0.06)',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  quickStatIcon: {
    fontSize: '22px',
  },
  quickStatValue: {
    display: 'block',
    fontSize: '17px',
    color: '#13203d',
  },
  quickStatLabel: {
    margin: '2px 0 0',
    fontSize: '12px',
    color: '#66738b',
  },
  shieldBanner: {
    marginTop: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    background: 'linear-gradient(135deg, #eef3ff 0%, #e8f8ef 100%)',
    borderRadius: '16px',
    padding: '14px 16px',
    border: '1px solid #dfe9fb',
  },
  shieldIcon: {
    fontSize: '26px',
  },
  shieldTitle: {
    margin: '0 0 4px',
    fontWeight: 700,
    color: '#13203d',
    fontSize: '14px',
  },
  shieldText: {
    margin: 0,
    color: '#55657a',
    fontSize: '13px',
    lineHeight: 1.5,
  },
  heroCard: {
    background: 'white',
    borderRadius: '24px',
    padding: '24px',
    boxShadow: '0 18px 45px rgba(19, 32, 61, 0.08)',
    border: '1px solid #e7ebf5',
  },
  heroImageWrap: {
    position: 'relative',
    borderRadius: '18px',
    overflow: 'hidden',
    marginBottom: '18px',
  },
  heroImage: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
    display: 'block',
  },
  heroImageOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: '16px',
    background: 'linear-gradient(180deg, rgba(19,32,61,0) 0%, rgba(19,32,61,0.75) 100%)',
  },
  heroImageName: {
    margin: '0 0 2px',
    color: 'white',
    fontSize: '16px',
    fontWeight: 700,
  },
  heroImageRole: {
    margin: 0,
    color: '#e2e8f7',
    fontSize: '13px',
  },
  heroTopRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '12px',
  },
  sectionLabel: {
    margin: '0 0 4px',
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    color: '#4b6bfa',
  },
  heroTitle: {
    margin: 0,
    fontSize: '24px',
  },
  progressBadge: {
    background: '#e8f8ef',
    color: '#177a45',
    padding: '10px 14px',
    borderRadius: '999px',
    fontWeight: 700,
  },
  heroText: {
    margin: '10px 0 20px',
    color: '#55657a',
    lineHeight: 1.6,
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '12px',
  },
  infoCard: {
    background: '#f7f9ff',
    borderRadius: '16px',
    padding: '14px',
    border: '1px solid #ebeff7',
  },
  infoLabel: {
    margin: '0 0 6px',
    color: '#66738b',
    fontSize: '12px',
    fontWeight: 600,
    textTransform: 'uppercase',
  },
  infoValue: {
    fontSize: '16px',
    color: '#13203d',
  },
  sectionCard: {
    background: 'white',
    borderRadius: '24px',
    padding: '24px',
    boxShadow: '0 18px 45px rgba(19, 32, 61, 0.08)',
    border: '1px solid #e7ebf5',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '18px',
  },
  sectionTitle: {
    margin: 0,
    fontSize: '20px',
  },
  metricStack: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  metricBox: {
    background: '#f5f7ff',
    borderRadius: '14px',
    padding: '10px 12px',
    minWidth: '92px',
    textAlign: 'center',
  },
  metricValue: {
    fontSize: '18px',
    fontWeight: 700,
    color: '#13203d',
  },
  metricLabel: {
    fontSize: '12px',
    color: '#5f6c80',
    marginTop: '4px',
  },
  timelineGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '14px',
  },
  timelineCard: {
    background: '#f8fbff',
    borderRadius: '18px',
    padding: '16px',
    border: '1px solid #e9eef8',
  },
  cardLabel: {
    margin: '0 0 6px',
    fontSize: '12px',
    fontWeight: 700,
    color: '#7293f0',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  timelineHeading: {
    margin: '0 0 8px',
    fontSize: '17px',
  },
  timelineText: {
    margin: '0 0 12px',
    color: '#55657a',
    lineHeight: 1.55,
  },
  timelineFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap',
  },
  statusChip: {
    background: '#eef8f1',
    color: '#177a45',
    padding: '6px 10px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 700,
  },
  dateText: {
    color: '#73809a',
    fontSize: '13px',
    fontWeight: 600,
  },
  campusGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '14px',
  },
  campusCard: {
    background: '#fdfeff',
    borderRadius: '18px',
    padding: '16px',
    border: '1px solid #e9eef8',
  },
}

export default App
