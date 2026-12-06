import React, { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [teams, setTeams] = useState(() => {
    const saved = localStorage.getItem('nhpl_teams');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'HC Ledoví Draci', gp: 4, w: 3, l: 1, pts: 9 },
      { id: 2, name: 'Puck Masters', gp: 4, w: 2, l: 2, pts: 6 }
    ];
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [newTeamName, setNewTeamName] = useState('');

  useEffect(() => {
    localStorage.setItem('nhpl_teams', JSON.stringify(teams));
  }, [teams]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === 'paja4424') {
      setIsAdmin(true);
      setPasswordInput('');
    } else {
      alert('Nesprávné heslo!');
    }
  };

  const addTeam = (e) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;
    setTeams([...teams, {
      id: Date.now(),
      name: newTeamName.trim(),
      gp: 0,
      w: 0,
      l: 0,
      pts: 0
    }]);
    setNewTeamName('');
  };

  const updateStat = (id, field, delta) => {
    setTeams(teams.map(team => {
      if (team.id !== id) return team;
      return { ...team, [field]: Math.max(0, team[field] + delta) };
    }));
  };

  const deleteTeam = (id) => {
    if (window.confirm('Opravdu chceš tento tým smazat?')) {
      setTeams(teams.filter(team => team.id !== id));
    }
  };

  const sortedTeams = [...teams].sort((a, b) => b.pts - a.pts || b.w - a.w);

  return (
    <div className="nhpl-wrapper">
      <div className="glow-bg"></div>
      
      <header className="nhpl-header">
        <span className="league-badge">OFICIÁLNÍ TABULKA</span>
        <h1>NHPL LIGA</h1>
        <p className="subtitle">Aktuální pořadí a statistiky týmů</p>
      </header>

      <main className="nhpl-container">
        <div className="glass-card">
          <div className="table-responsive">
            <table className="nhpl-table">
              <thead>
                <tr>
                  <th>Poř.</th>
                  <th>Tým</th>
                  <th title="Odehrané zápasy">Z</th>
                  <th title="Výhry">V</th>
                  <th title="Prohry">P</th>
                  <th title="Body">B</th>
                  {isAdmin && <th>Správa</th>}
                </tr>
              </thead>
              <tbody>
                {sortedTeams.map((team, index) => (
                  <tr key={team.id} className={index === 0 ? 'top-rank' : ''}>
                    <td className="rank">
                      <span className={`rank-badge rank-${index + 1}`}>{index + 1}</span>
                    </td>
                    <td className="team-name">{team.name}</td>
                    <td>
                      <span className="stat-val">{team.gp}</span>
                      {isAdmin && (
                        <div className="btn-group">
                          <button onClick={() => updateStat(team.id, 'gp', 1)}>+</button>
                          <button onClick={() => updateStat(team.id, 'gp', -1)}>-</button>
                        </div>
                      )}
                    </td>
                    <td>
                      <span className="stat-val">{team.w}</span>
                      {isAdmin && (
                        <div className="btn-group">
                          <button onClick={() => updateStat(team.id, 'w', 1)}>+</button>
                          <button onClick={() => updateStat(team.id, 'w', -1)}>-</button>
                        </div>
                      )}
                    </td>
                    <td>
                      <span className="stat-val">{team.l}</span>
                      {isAdmin && (
                        <div className="btn-group">
                          <button onClick={() => updateStat(team.id, 'l', 1)}>+</button>
                          <button onClick={() => updateStat(team.id, 'l', -1)}>-</button>
                        </div>
                      )}
                    </td>
                    <td className="points">
                      <span className="pts-pill">{team.pts}</span>
                      {isAdmin && (
                        <div className="btn-group">
                          <button onClick={() => updateStat(team.id, 'pts', 1)}>+</button>
                          <button onClick={() => updateStat(team.id, 'pts', -1)}>-</button>
                        </div>
                      )}
                    </td>
                    {isAdmin && (
                      <td>
                        <button className="delete-btn" onClick={() => deleteTeam(team.id)}>✕</button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="controls-section">
          {isAdmin ? (
            <div className="admin-panel glass-card">
              <form onSubmit={addTeam} className="add-form">
                <input
                  type="text"
                  placeholder="Název nového týmu..."
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                />
                <button type="submit" className="primary-btn">+ Přidat tým</button>
              </form>
              <button onClick={() => setIsAdmin(false)} className="logout-btn">Zamknout úpravy</button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="login-box">
              <input
                type="password"
                placeholder="Admin heslo"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
              />
              <button type="submit" className="primary-btn">Odemknout</button>
            </form>
          )}
        </div>
      </main>

      <footer className="nhpl-footer">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
          <span>Instagram (@pajaaa_ma)</span>
        </a>
      </footer>
    </div>
  );
}
