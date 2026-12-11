const teams = await eda.dmt_Team.getAllTeamsInfo();
const teamProjects = [];

for (const team of teams) {
  const ids = await eda.dmt_Project.getAllProjectsUuid(team.uuid);
  teamProjects.push({ team, ids });
}

const current = await eda.dmt_Project.getCurrentProjectInfo();
return {
  teamProjects,
  current,
};
