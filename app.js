// Nav Btns
const dashboardBtn = document.querySelectorAll(".dashboardBtn");
const squadBtn = document.querySelectorAll(".squadBtn");
const fixtureBtn = document.querySelectorAll(".fixtureBtn");
const statisticBtn = document.querySelectorAll(".statisticBtn");
const performanceBtn = document.querySelectorAll(".performanceBtn");
//Sections
const pageTitle = document.getElementById("pageTitle");
const sections = document.querySelectorAll("section");
const dashboard = document.getElementById("dashboard");
const squad = document.getElementById("squad");
const fixture = document.getElementById("fixture");
const statistic = document.getElementById("statistic");
const performance = document.getElementById("performance");

function pageSwitching() {
  dashboardBtn.forEach((btn) => {
    btn.onclick = () => {
      sections.forEach((section) => {
        section.style.display = "none";
      });
      dashboard.style.display = "block";
      pageTitle.textContent = "DASHBOARD";
    };
  });

  squadBtn.forEach((btn) => {
    btn.onclick = () => {
      sections.forEach((section) => {
        section.style.display = "none";
      });
      squad.style.display = "block";
      pageTitle.textContent = "SQUAD";
    };
  });

  fixtureBtn.forEach((btn) => {
    btn.onclick = () => {
      sections.forEach((section) => {
        section.style.display = "none";
      });
      fixture.style.display = "block";
      pageTitle.textContent = "FIXTURE";
    };
  });

  statisticBtn.forEach((btn) => {
    btn.onclick = () => {
      sections.forEach((section) => {
        section.style.display = "none";
      });
      statistic.style.display = "block";
      pageTitle.textContent = "STATISTIC";
    };
  });

  performanceBtn.forEach((btn) => {
    btn.onclick = () => {
      sections.forEach((section) => {
        section.style.display = "none";
      });
      performance.style.display = "block";
      pageTitle.textContent = "PERFORMANCE";
    };
  });
}

pageSwitching();

function toggleConsole() {
  const body = document.querySelector(".console_body");
  const btn = document.querySelector(".console_toggle");
  const isHidden = body.classList.toggle("hidden");
  btn.textContent = isHidden ? "Show" : "Hide";
}

const superEagles = {
  dom: {
    squadTable: document.querySelector(".table-data"),
    newUser: document.getElementById("newPlayer"),
    newTeam: document.getElementById("team"),
    newPosition: document.getElementById("newPosition"),
    jersery: document.getElementById("jerseyNumber"),
    totalGoals: document.getElementById("goals"),
    totalAssists: document.getElementById("assists"),
    addBtn: document.getElementById("add_btn"),
    sortBtn: document.querySelector(".sort"),
    squadCount: document.querySelectorAll(".squad_count"),
    uiTotalGoals: document.querySelectorAll(".total_goals"),
  },

  players: [
    {
      id: 1,
      jerseyNumber: 1,
      name: "Stanley Nwabali",
      position: "GK",
      goals: 3,
      assists: 1,
      team: "Chippa United",
    },

    {
      id: 2,
      jerseyNumber: 9,
      name: "Victor Osimhen",
      position: "FW",
      goals: 5,
      assists: 3,
      team: "Galatasaray",
    },

    {
      id: 3,
      jerseyNumber: 10,
      name: "Ademola Lookman",
      position: "FW",
      goals: 4,
      assists: 2,
      team: "Atalanta",
    },

    {
      id: 4,
      jerseyNumber: 4,
      name: "Wilfred Ndidi",
      position: "MF",
      goals: 2,
      assists: 1,
      team: "Leiceter City",
    },

    {
      id: 5,
      jerseyNumber: 5,
      name: "William Troost-Ekong",
      position: "DF",
      goals: 1,
      assists: 0,
      team: "Watford",
    },

    {
      id: 6,
      jerseyNumber: 17,
      name: "Alex Iwobi",
      position: "MF",
      goals: 2,
      assists: 3,
      team: "Fulham",
    },
  ],

  displaySquad: function (playersToShow) {
    const maxGoals = playersToShow.reduce((acc, player) => {
      return Math.max(acc, player.goals);
    }, 0);

    return (this.dom.squadTable.innerHTML = playersToShow
      .map((player) => {
        const [first, last] = player.name.split(" ");
        const initials = first.charAt(0) + last.charAt(0);
        const positionClasses = {
          FW: "avatar--fw",
          MF: "avatar--mf",
          DF: "avatar--df",
          GK: "avatar--gk",
        };

        const positionBadgeClasses = {
          FW: "position_badge--fw",
          MF: "position_badge--mf",
          DF: "position_badge--df",
          GK: "position_badge--gk",
        };

        const badgeClass = positionBadgeClasses[player.position];
        const avatarClass = positionClasses[player.position];
        const goalWidth = (player.goals / maxGoals) * 100;
        console.log(goalWidth);
        return `<div class="table_row active">
                <p class="row_num">${player.jerseyNumber}</p>

                <div class="player_info">
                  <div class="avatar ${avatarClass}">
                    <span>${initials}</span>
                  </div>
                  <div>
                    <p class="player_name">${player.name}</p>
                    <p class="player_role">Top Scorer</p>
                  </div>
                </div>

                <div>
                  <span class="position_badge ${badgeClass}">${player.position}</span>
                </div>

                <div class="goals_cell">
                  <div class="goal_bar">
                    <div class="goal_fill" style="width: ${goalWidth}%"></div>
                  </div>
                  <span class="goal_num">${player.goals}</span>
                </div>

                <p class="assists_num">${player.assists}</p>
                <p class="club_name">${player.team}</p>
              </div>`;
      })
      .join(""));
  },

  addPlayer: function () {
    const addNewPlayer = {
      id: this.players.length + 1,
      jerseyNumber: this.dom.jersery.value,
      name: this.dom.newUser.value,
      position: this.dom.newPosition.value,
      goals: parseInt(this.dom.totalGoals.value),
      assists: parseInt(this.dom.totalAssists.value),
      team: this.dom.newTeam.value,
    };

    playersToShow.push(addNewPlayer);
    this.displaySquad();
  },

  filterByPosition: function (position) {
    if (position === "All") {
      this.displaySquad(this.players);
    } else {
      const filteredArray = this.players.filter((p) => p.position === position);
      this.displaySquad(filteredArray);
    }
  },
};

superEagles.dom.addBtn.addEventListener("click", function () {
  superEagles.addPlayer();
});

superEagles.dom.sortBtn.addEventListener("click", (e) => {
  let eachBtn = e.target.dataset.position;
  superEagles.filterByPosition(eachBtn);
});

superEagles.displaySquad();
