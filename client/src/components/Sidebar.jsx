import csesProblems from '../engine/csesProblems';

export default function Sidebar({ activeProblem, onSelectProblem, onCustomMode }) {
  return (
    <aside className="sidebar" id="sidebar">
      <div className="sidebar-header">
        <h2>CSES DP Problems</h2>
      </div>
      <div className="sidebar-content">
        <div
          className={`problem-card ${activeProblem === 'custom' ? 'active' : ''}`}
          onClick={onCustomMode}
          id="btn-custom-code"
        >
          <span className="problem-title">✏️ Custom Code</span>
          <div className="problem-meta">
            <span className="badge badge-1d">custom</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              Write your own DP
            </span>
          </div>
        </div>

        {csesProblems.map((problem) => (
          <div
            key={problem.id}
            className={`problem-card ${activeProblem === problem.id ? 'active' : ''}`}
            onClick={() => onSelectProblem(problem.id)}
            id={`problem-${problem.id}`}
          >
            <span className="problem-title">{problem.title}</span>
            <div className="problem-meta">
              <span className={`badge badge-${problem.difficulty}`}>
                {problem.difficulty}
              </span>
              <span className={`badge badge-${problem.dpType}`}>
                {problem.dpType.toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
