import React, { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [teams, setTeams] = useState(() => {
    const saved = localStorage.getItem('zpl_teams');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Tým 1', gp: 0, w: 0, l: 0, pts: 0 },
      { id: 2, name: 'Tým 2', gp: 0, w: 0, l: 0, pts: 0 }
    ];
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [newTeamName, setNewTeamName] = useState('');

  useEffect(() => {
    localStorage.setItem('zpl_teams', JSON.stringify(teams));
  }, [teams]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === 'paja4424') {
      setIsAdmin(true);
      setPasswordInput('');
    } else {
      alert('Špatné heslo!');
    }
  };

  const addTeam = (e) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;
    const newTeam = {
      id: Date.now(),
      name: newTeamName,
      gp: 0,
      w: 0,
      l: 0,
      pts: 0
    };
    setTeams([...teams, newTeam]);
    setNewTeamName('');
  };

  const updateStat = (id, field, delta) => {
    setTeams(teams.map(team => {
      if (team.id !== id) return team;
      const newVal = Math.max(0, team[field] + delta);
      return { ...team, [field]: newVal };
    }));
  };

  const deleteTeam = (id) => {
    setTeams(teams.filter(team => team.id !== id));
  };

  const sortedTeams = [...teams].sort((a, b) => b.pts - a.pts || b.w - a.w);

  return (
    <div className="nhpl-wrapper">
      <header className="nhpl-header">
        <h1>Tabulka ZPL</h1>
      </header>

      <main className="nhpl-container">
        <div className="table-responsive">
          <table className="nhpl-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Tým</th>
                <th>Z</th>
                <th>V</th>
                <th>P</th>
                <th>B</th>
                {isAdmin && <th>Úpravy</th>}
              </tr>
            </thead>
            <tbody>
              {sortedTeams.map((team, index) => (
                <tr key={team.id}>
                  <td className="rank">{index + 1}.</td>
                  <td className="team-name">{team.name}</td>
                  <td>
                    {team.gp}
                    {isAdmin && (
                      <div className="btn-group">
                        <button onClick={() => updateStat(team.id, 'gp', 1)}>+</button>
                        <button onClick={() => updateStat(team.id, 'gp', -1)}>-</button>
                      </div>
                    )}
                  </td>
                  <td>
                    {team.w}
                    {isAdmin && (
                      <div className="btn-group">
                        <button onClick={() => updateStat(team.id, 'w', 1)}>+</button>
                        <button onClick={() => updateStat(team.id, 'w', -1)}>-</button>
                      </div>
                    )}
                  </td>
                  <td>
                    {team.l}
                    {isAdmin && (
                      <div className="btn-group">
                        <button onClick={() => updateStat(team.id, 'l', 1)}>+</button>
                        <button onClick={() => updateStat(team.id, 'l', -1)}>-</button>
                      </div>
                    )}
                  </td>
                  <td className="points">
                    {team.pts}
                    {isAdmin && (
                      <div className="btn-group">
                        <button onClick={() => updateStat(team.id, 'pts', 1)}>+</button>
                        <button onClick={() => updateStat(team.id, 'pts', -1)}>-</button>
                      </div>
                    )}
                  </td>
                  {isAdmin && (
                    <td>
                      <button className="delete-btn" onClick={() => deleteTeam(team.id)}>Smazat</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {isAdmin ? (
          <div className="admin-panel">
            <form onSubmit={addTeam} className="add-form">
              <input
                type="text"
                placeholder="Název nového týmu..."
                value={newTeamName}
                onChange={(e) => setNewTeamName(e.target.value)}
              />
              <button type="submit" className="primary-btn">Přidat tým</button>
            </form>
            <button onClick={() => setIsAdmin(false)} className="logout-btn">Odhlásit admina</button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="login-box">
            <input
              type="password"
              placeholder="Admin heslo"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
            />
            <button type="submit" className="primary-btn">Odemknout úpravy</button>
          </form>
        )}
      </main>

      <footer className="nhpl-footer">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="ig-link"
        >
          Instagram (@pajaaa_ma)
        </a>
      </footer>
    </div>
  );
}
