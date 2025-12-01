// --- EMBEDDED DATA: 10 IPL franchises with detailed history ---
const iplStatsData = [
    { 
        name: "Mumbai Indians", color: "#003A79", titles: 5, total_matches: 231, wins: 132, win_percentage: 57.14, most_potm: 20, 
        trophies: [
            { year: 2013, venue: "Eden Gardens, Kolkata", top_player: "Kieron Pollard" },
            { year: 2015, venue: "Eden Gardens, Kolkata", top_player: "Rohit Sharma" },
            { year: 2017, venue: "Rajiv Gandhi Intl. Stadium, Hyderabad", top_player: "Krunal Pandya" },
            { year: 2019, venue: "Rajiv Gandhi Intl. Stadium, Hyderabad", top_player: "Jasprit Bumrah" },
            { year: 2020, venue: "Dubai International Stadium", top_player: "Trent Boult" }
        ],
        top_squad: ["Rohit Sharma", "Jasprit Bumrah", "Suryakumar Yadav", "Hardik Pandya"]
    },
    { 
        name: "Chennai Super Kings", color: "#FDB913", titles: 5, total_matches: 218, wins: 130, win_percentage: 59.63, most_potm: 18,
        trophies: [
            { year: 2010, venue: "DY Patil Stadium, Mumbai", top_player: "Suresh Raina" },
            { year: 2011, venue: "M.A. Chidambaram Stadium, Chennai", top_player: "M. Vijay" },
            { year: 2018, venue: "Wankhede Stadium, Mumbai", top_player: "Shane Watson" },
            { year: 2021, venue: "Dubai International Stadium", top_player: "Faf du Plessis" },
            { year: 2023, venue: "Narendra Modi Stadium, Ahmedabad", top_player: "Devon Conway" }
        ],
        top_squad: ["M.S. Dhoni", "Ravindra Jadeja", "Suresh Raina", "Dwayne Bravo"]
    },
    { 
        name: "Kolkata Knight Riders", color: "#3F3B66", titles: 2, total_matches: 237, wins: 114, win_percentage: 48.10, most_potm: 15,
        trophies: [
            { year: 2012, venue: "M.A. Chidambaram Stadium, Chennai", top_player: "Manvinder Bisla" },
            { year: 2014, venue: "M. Chinnaswamy Stadium, Bengaluru", top_player: "Manish Pandey" }
        ],
        top_squad: ["Andre Russell", "Sunil Narine", "Gautam Gambhir", "Shreyas Iyer"]
    },
    { 
        name: "Royal Challengers Bangalore", color: "#F62947", titles: 0, total_matches: 241, wins: 115, win_percentage: 47.72, most_potm: 22,
        trophies: [],
        top_squad: ["Virat Kohli", "AB de Villiers", "Chris Gayle", "Faf du Plessis"]
    },
    { 
        name: "Sunrisers Hyderabad", color: "#F26522", titles: 1, total_matches: 170, wins: 85, win_percentage: 50.00, most_potm: 10,
        trophies: [{ year: 2016, venue: "M. Chinnaswamy Stadium, Bengaluru", top_player: "Ben Cutting" }],
        top_squad: ["David Warner", "Bhuvneshwar Kumar", "Rashid Khan", "Kane Williamson"]
    },
    { 
        name: "Delhi Capitals", color: "#1C2357", titles: 0, total_matches: 238, wins: 108, win_percentage: 45.38, most_potm: 14,
        trophies: [],
        top_squad: ["Rishabh Pant", "Virender Sehwag", "David Warner", "Axar Patel"]
    },
    { 
        name: "Punjab Kings", color: "#AA425D", titles: 0, total_matches: 232, wins: 107, win_percentage: 46.12, most_potm: 11,
        trophies: [],
        top_squad: ["KL Rahul", "Chris Gayle", "Glenn Maxwell", "Arshdeep Singh"]
    },
    { 
        name: "Rajasthan Royals", color: "#FFBBEE", titles: 1, total_matches: 198, wins: 98, win_percentage: 49.49, most_potm: 9,
        trophies: [{ year: 2008, venue: "DY Patil Stadium, Mumbai", top_player: "Yusuf Pathan" }],
        top_squad: ["Shane Warne", "Sanju Samson", "Jos Buttler", "Shane Watson"]
    },
    { 
        name: "Gujarat Titans", color: "#00A8A9", titles: 1, total_matches: 31, wins: 20, win_percentage: 64.52, most_potm: 5,
        trophies: [{ year: 2022, venue: "Narendra Modi Stadium, Ahmedabad", top_player: "Hardik Pandya" }],
        top_squad: ["Hardik Pandya", "Rashid Khan", "Shubman Gill", "Mohammed Shami"]
    },
    { 
        name: "Lucknow Super Giants", color: "#46305C", titles: 0, total_matches: 31, wins: 17, win_percentage: 54.84, most_potm: 4,
        trophies: [],
        top_squad: ["KL Rahul", "Marcus Stoinis", "Ravi Bishnoi", "Quinton de Kock"]
    }
];

// Global Element References
const container = document.getElementById('teamStatsContainer');
const filterInput = document.getElementById('teamFilter');
const modal = document.getElementById('team-modal');
const closeButton = document.querySelector('.close-button');
const modalTeamName = document.getElementById('modal-team-name');
const modalDetailsContainer = document.getElementById('modal-details-container');
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle ? themeToggle.querySelector('i') : null;


// Function to render the team cards onto the page
function renderTeams(data) {
    container.innerHTML = ''; 

    if (data.length === 0) {
        container.innerHTML = '<p style="text-align:center; grid-column: 1 / -1; color:#999;">No teams match your search criteria.</p>';
        return;
    }

    data.forEach(team => {
        const card = document.createElement('div');
        card.className = 'team-card';
        card.style.borderTopColor = team.color;
        
        // Add click listener to show modal
        card.addEventListener('click', () => showTeamDetails(team)); 

        const name = document.createElement('h2');
        name.className = 'team-name';
        name.textContent = team.name;

        const statsList = document.createElement('div');

        const createStat = (label, value, isPercentage = false) => {
            const item = document.createElement('div');
            item.className = 'stat-item';
            
            let displayValue = value;
            if (value === null || value === undefined) {
                displayValue = 'N/A';
            } else if (isPercentage) {
                displayValue = `${value.toFixed(2)}%`;
            }

            item.innerHTML = `
                <span class="stat-label">${label}</span>
                <span class="stat-value">${displayValue}</span>
            `;
            return item;
        };

        statsList.appendChild(createStat('Championship Titles 🏆', team.titles));
        statsList.appendChild(createStat('Total Matches Played', team.total_matches));
        statsList.appendChild(createStat('Total Wins', team.wins));
        statsList.appendChild(createStat('Win Percentage', team.win_percentage, true));
        statsList.appendChild(createStat('Most Player of the Match (Team)', team.most_potm));

        card.appendChild(name);
        card.appendChild(statsList);
        container.appendChild(card);
    });
}

// MODAL DISPLAY FUNCTION
function showTeamDetails(team) {
    if (!modal || !modalDetailsContainer) return;

    modalTeamName.textContent = team.name;
    modalDetailsContainer.innerHTML = '';

    // 1. Trophy Wins Section
    let trophyHTML = '<div class="detail-section"><h3>🏆 Championship Wins</h3>';
    if (team.trophies.length === 0) {
        trophyHTML += '<p>The team is yet to win an IPL title.</p>';
    } else {
        trophyHTML += '<ul class="detail-list">';
        team.trophies.forEach(trophy => {
            trophyHTML += `
                <li>
                    <strong>${trophy.year}</strong>: Final won at <em>${trophy.venue}</em>. 
                    (POTM: ${trophy.top_player})
                </li>
            `;
        });
        trophyHTML += '</ul>';
    }
    trophyHTML += '</div>';

    // 2. Top Squad Players Section
    let squadHTML = '<div class="detail-section"><h3>⭐ Star Players</h3>';
    squadHTML += '<ul class="detail-list">';
    team.top_squad.forEach(player => {
        squadHTML += `<li>${player}</li>`;
    });
    squadHTML += '</ul></div>';

    modalDetailsContainer.innerHTML = trophyHTML + squadHTML;
    modal.style.display = 'block'; // Show the modal
}

// Function to handle filtering based on user input
function handleFilter() {
    const searchTerm = filterInput.value.toLowerCase();
    
    const filteredData = iplStatsData.filter(team => {
        const teamNameMatch = team.name.toLowerCase().includes(searchTerm);
        const statMatch = Object.values(team).some(value => 
            String(value).toLowerCase().includes(searchTerm)
        );
        return teamNameMatch || statMatch;
    });

    renderTeams(filteredData);
}

// MODAL CLOSING LOGIC
if (closeButton) {
    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

// Close the modal if the user clicks anywhere outside of it
window.addEventListener('click', (event) => {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
});

// Attach the filter function to the input event
if (filterInput) {
    filterInput.addEventListener('keyup', handleFilter);
}


// -----------------------------------------------------------------------------------------
// THEME TOGGLE LOGIC
// -----------------------------------------------------------------------------------------

function setTheme(isDark) {
    if (isDark) {
        body.classList.add('dark-theme');
        if (icon) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-theme');
        if (icon) {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
        localStorage.setItem('theme', 'light');
    }
}

function initializeTheme() {
    // Only run if the body element is present (i.e., we are on index.html)
    if (body.tagName.toLowerCase() === 'body' && !body.classList.contains('dark-theme')) {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        // Default to system preference if no saved theme, otherwise use saved theme
        if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
            setTheme(true);
        } else {
            setTheme(false);
        }
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isCurrentlyDark = body.classList.contains('dark-theme');
        setTheme(!isCurrentlyDark); // Toggle the theme
    });
}


// Initial call to render ALL data when the page is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only attempt to render cards if the container exists (i.e., we are on index.html)
    if (container) {
        renderTeams(iplStatsData); 
        initializeTheme(); 
    }
});