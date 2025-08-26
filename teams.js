// NFL teams data extracted from team_data_webapp.csv
const teams = [
  { abbr: "ARI", name: "Arizona Cardinals", division: "NFC West", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/ari.png" },
  { abbr: "ATL", name: "Atlanta Falcons", division: "NFC South", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/atl.png" },
  { abbr: "BAL", name: "Baltimore Ravens", division: "AFC North", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/bal.png" },
  { abbr: "BUF", name: "Buffalo Bills", division: "AFC East", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/buf.png" },
  { abbr: "CAR", name: "Carolina Panthers", division: "NFC South", logo: "https://a.espncdn.com/i/teamlogos/nfl/500-dark/car.png" },
  { abbr: "CHI", name: "Chicago Bears", division: "NFC North", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/chi.png" },
  { abbr: "CIN", name: "Cincinnati Bengals", division: "AFC North", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/cin.png" },
  { abbr: "CLE", name: "Cleveland Browns", division: "AFC North", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/cle.png" },
  { abbr: "DAL", name: "Dallas Cowboys", division: "NFC East", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/dal.png" },
  { abbr: "DEN", name: "Denver Broncos", division: "AFC West", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/den.png" },
  { abbr: "DET", name: "Detroit Lions", division: "NFC North", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/det.png" },
  { abbr: "GB", name: "Green Bay Packers", division: "NFC North", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/gb.png" },
  { abbr: "HOU", name: "Houston Texans", division: "AFC South", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/hou.png" },
  { abbr: "IND", name: "Indianapolis Colts", division: "AFC South", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/ind.png" },
  { abbr: "JAX", name: "Jacksonville Jaguars", division: "AFC South", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/jax.png" },
  { abbr: "KC", name: "Kansas City Chiefs", division: "AFC West", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/kc.png" },
  { abbr: "LA", name: "Los Angeles Rams", division: "NFC West", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/lar.png" },
  { abbr: "LAC", name: "Los Angeles Chargers", division: "AFC West", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/lac.png" },
  { abbr: "LV", name: "Las Vegas Raiders", division: "AFC West", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/lv.png" },
  { abbr: "MIA", name: "Miami Dolphins", division: "AFC East", logo: "https://a.espncdn.com/i/teamlogos/nfl/500/mia.png" }
];

const teamSelect = document.getElementById('teamSelect');
const teamLogo = document.getElementById('teamLogo');
const teamName = document.getElementById('teamName');
const teamDivision = document.getElementById('teamDivision');

// Populate dropdown
teams.forEach(team => {
  const option = document.createElement('option');
  option.value = team.abbr;
  option.textContent = team.name;
  teamSelect.appendChild(option);
});

// Show info for selected team
function showTeamInfo(abbr) {
  const team = teams.find(t => t.abbr === abbr);
  if (team) {
    teamLogo.src = team.logo;
    teamLogo.style.display = 'block';
    teamName.textContent = team.name;
    teamDivision.textContent = team.division;
  } else {
    teamLogo.style.display = 'none';
    teamName.textContent = '';
    teamDivision.textContent = '';
  }
}

teamSelect.addEventListener('change', e => {
  showTeamInfo(e.target.value);
});

// Show first team by default
if (teams.length > 0) {
  teamSelect.value = teams[0].abbr;
  showTeamInfo(teams[0].abbr);
}
