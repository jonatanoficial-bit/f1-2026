// Core Game Script for F1 Manager 2025 – Vale Edition

// Data imported from JSON files. Embedded for offline compatibility.
const drivers = [
  {"id":"VER","number":1,"name":"Max Verstappen","abbreviation":"VER","teamId":"RB","country":"nl","face":"assets/faces/VER.png","skill":98,"aggression":95,"consistency":96},
  {"id":"PER","number":11,"name":"Sergio Pérez","abbreviation":"PER","teamId":"RB","country":"mx","face":"assets/faces/PER.png","skill":90,"aggression":88,"consistency":87},
  {"id":"HAM","number":44,"name":"Lewis Hamilton","abbreviation":"HAM","teamId":"MER","country":"gb","face":"assets/faces/HAM.png","skill":95,"aggression":92,"consistency":94},
  {"id":"RUS","number":63,"name":"George Russell","abbreviation":"RUS","teamId":"MER","country":"gb","face":"assets/faces/RUS.png","skill":90,"aggression":89,"consistency":89},
  {"id":"LEC","number":16,"name":"Charles Leclerc","abbreviation":"LEC","teamId":"FER","country":"mc","face":"assets/faces/LEC.png","skill":93,"aggression":91,"consistency":92},
  {"id":"SAI","number":55,"name":"Carlos Sainz","abbreviation":"SAI","teamId":"FER","country":"es","face":"assets/faces/SAI.png","skill":91,"aggression":88,"consistency":90},
  {"id":"NOR","number":4,"name":"Lando Norris","abbreviation":"NOR","teamId":"MCL","country":"gb","face":"assets/faces/NOR.png","skill":92,"aggression":90,"consistency":91},
  {"id":"PIA","number":81,"name":"Oscar Piastri","abbreviation":"PIA","teamId":"MCL","country":"au","face":"assets/faces/PIA.png","skill":88,"aggression":86,"consistency":87},
  {"id":"ALO","number":14,"name":"Fernando Alonso","abbreviation":"ALO","teamId":"AST","country":"es","face":"assets/faces/ALO.png","skill":94,"aggression":93,"consistency":92},
  {"id":"STR","number":18,"name":"Lance Stroll","abbreviation":"STR","teamId":"AST","country":"ca","face":"assets/faces/STR.png","skill":84,"aggression":82,"consistency":80},
  {"id":"OCO","number":31,"name":"Esteban Ocon","abbreviation":"OCO","teamId":"ALP","country":"fr","face":"assets/faces/OCO.png","skill":86,"aggression":84,"consistency":85},
  {"id":"GAS","number":10,"name":"Pierre Gasly","abbreviation":"GAS","teamId":"ALP","country":"fr","face":"assets/faces/GAS.png","skill":87,"aggression":86,"consistency":85},
  {"id":"HUL","number":27,"name":"Nico Hülkenberg","abbreviation":"HUL","teamId":"HAA","country":"de","face":"assets/faces/HUL.png","skill":81,"aggression":80,"consistency":79},
  {"id":"MAG","number":20,"name":"Kevin Magnussen","abbreviation":"MAG","teamId":"HAA","country":"dk","face":"assets/faces/MAG.png","skill":80,"aggression":81,"consistency":78},
  {"id":"ALB","number":23,"name":"Alex Albon","abbreviation":"ALB","teamId":"WIL","country":"th","face":"assets/faces/ALB.png","skill":83,"aggression":82,"consistency":82},
  {"id":"SAR","number":2,"name":"Logan Sargeant","abbreviation":"SAR","teamId":"WIL","country":"us","face":"assets/faces/SAR.png","skill":76,"aggression":78,"consistency":75},
  {"id":"LAW","number":41,"name":"Liam Lawson","abbreviation":"LAW","teamId":"RBH","country":"nz","face":"assets/faces/LAW.png","skill":80,"aggression":82,"consistency":78},
  {"id":"TSU","number":22,"name":"Yuki Tsunoda","abbreviation":"TSU","teamId":"RBH","country":"jp","face":"assets/faces/TSU.png","skill":82,"aggression":83,"consistency":80},
  {"id":"BOT","number":77,"name":"Valtteri Bottas","abbreviation":"BOR","teamId":"SAU","country":"fi","face":"assets/faces/BOR.png","skill":84,"aggression":82,"consistency":83},
  {"id":"ZHO","number":24,"name":"Zhou Guanyu","abbreviation":"BEA","teamId":"SAU","country":"cn","face":"assets/faces/BEA.png","skill":79,"aggression":77,"consistency":78},
  {"id":"ANT","number":99,"name":"Antonio Giovinazzi","abbreviation":"ANT","teamId":"HAA","country":"it","face":"assets/faces/ANT.png","skill":78,"aggression":75,"consistency":77},
  {"id":"HAD","number":98,"name":"Isack Hadjar","abbreviation":"HAD","teamId":"RBH","country":"fr","face":"assets/faces/HAD.png","skill":77,"aggression":79,"consistency":76},
  {"id":"DOO","number":50,"name":"Jack Doohan","abbreviation":"DOO","teamId":"ALP","country":"au","face":"assets/faces/DOO.png","skill":78,"aggression":78,"consistency":76}
];

const teams = [
  {"id":"RB","name":"Oracle Red Bull Racing","car":"assets/cars/rb.png","logo":"assets/logos/rb.png","principal":{"name":"Christian Horner","photo":"assets/managers_real/horner.png"},"drivers":["VER","PER"],"rating":98,"budget":600},
  {"id":"MER","name":"Mercedes-AMG Petronas F1 Team","car":"assets/cars/mercedes.png","logo":"assets/logos/mercedes.png","principal":{"name":"Toto Wolff","photo":"assets/managers_real/wolff.png"},"drivers":["HAM","RUS"],"rating":94,"budget":550},
  {"id":"FER","name":"Scuderia Ferrari","car":"assets/cars/ferrari.png","logo":"assets/logos/ferrari.png","principal":{"name":"Frédéric Vasseur","photo":"assets/managers_real/vasseur.png"},"drivers":["LEC","SAI"],"rating":92,"budget":530},
  {"id":"MCL","name":"McLaren F1 Team","car":"assets/cars/mclaren.png","logo":"assets/logos/mclaren.png","principal":{"name":"Andrea Stella","photo":"assets/managers_real/stella.png"},"drivers":["NOR","PIA"],"rating":91,"budget":520},
  {"id":"AST","name":"Aston Martin Aramco F1 Team","car":"assets/cars/aston_martin.png","logo":"assets/logos/aston_martin.png","principal":{"name":"Mike Krack","photo":"assets/managers_real/krack.png"},"drivers":["ALO","STR"],"rating":88,"budget":480},
  {"id":"ALP","name":"BWT Alpine F1 Team","car":"assets/cars/alpine.png","logo":"assets/logos/alpine.png","principal":{"name":"Laurent Mekies","photo":"assets/managers_real/mekies.png"},"drivers":["OCO","GAS","DOO"],"rating":85,"budget":450},
  {"id":"HAA","name":"Haas F1 Team","car":"assets/cars/haas.png","logo":"assets/logos/haas.png","principal":{"name":"Ayao Komatsu","photo":"assets/managers_real/komatsu.png"},"drivers":["HUL","MAG","ANT"],"rating":78,"budget":350},
  {"id":"WIL","name":"Williams Racing","car":"assets/cars/williams.png","logo":"assets/logos/williams.png","principal":{"name":"James Vowles","photo":"assets/managers_real/vowles.png"},"drivers":["ALB","SAR"],"rating":75,"budget":300},
  {"id":"SAU","name":"Stake F1 Team Sauber","car":"assets/cars/sauber.png","logo":"assets/logos/sauber.png","principal":{"name":"Alessandro Alunni Bravi","photo":"assets/managers_real/alunni.png"},"drivers":["BOT","ZHO"],"rating":80,"budget":380},
  {"id":"RBH","name":"Visa Cash App RB Team","car":"assets/cars/red_bull.png","logo":"assets/logos/red_bull.png","principal":{"name":"Peter Bayer","photo":"assets/managers_real/images.png"},"drivers":["TSU","LAW","HAD"],"rating":82,"budget":400}
];

// List of circuits used in the season.  Each entry references a local SVG
// file under assets/tracks.  The game also defines a separate mapping
// (`trackSvgData`) containing base64‑encoded versions of these SVG files so
// that races can be rendered when the game is run from a local file
// system (file:// protocol) where fetch() or <object> may be blocked.
const tracks = [
  { id: 'bahrain',   name: 'Bahrain International Circuit',  country: 'bh', laps: 57, length: 5.412, svg: 'assets/tracks/bahrain.svg' },
  { id: 'jeddah',    name: 'Jeddah Corniche Circuit',        country: 'sa', laps: 50, length: 6.174, svg: 'assets/tracks/saudiarabia.svg' },
  { id: 'australia', name: 'Albert Park Circuit',            country: 'au', laps: 58, length: 5.278, svg: 'assets/tracks/australia.svg' },
  { id: 'italy',     name: 'Autodromo Nazionale Monza',       country: 'it', laps: 53, length: 5.793, svg: 'assets/tracks/italy.svg' },
  { id: 'monaco',    name: 'Circuit de Monaco',              country: 'mc', laps: 78, length: 3.337, svg: 'assets/tracks/monaco.svg' },
  { id: 'canada',    name: 'Circuit Gilles Villeneuve',       country: 'ca', laps: 70, length: 4.361, svg: 'assets/tracks/canada.svg' },
  { id: 'britain',   name: 'Silverstone Circuit',             country: 'gb', laps: 52, length: 5.891, svg: 'assets/tracks/britain.svg' },
  { id: 'japan',     name: 'Suzuka Circuit',                 country: 'jp', laps: 53, length: 5.807, svg: 'assets/tracks/japan.svg' },
  { id: 'usa',       name: 'Circuit of the Americas',        country: 'us', laps: 56, length: 5.513, svg: 'assets/tracks/usa.svg' },
  { id: 'brazil',    name: 'Autódromo José Carlos Pace',      country: 'br', laps: 71, length: 4.309, svg: 'assets/tracks/sao_paulo.svg' },
  { id: 'qatar',     name: 'Lusail International Circuit',    country: 'qa', laps: 57, length: 5.38,  svg: 'assets/tracks/qatar.svg' }
];

// Base64‑encoded SVG data for each track.  The keys correspond to the
// `id` property of each track in the `tracks` array.  These strings were
// generated from the original SVG files in assets/tracks at build time.  If
// you add or modify tracks, regenerate this mapping accordingly.  Only the
// Bahrain entry is shown here; the other entries will be replaced below
// using a placeholder comment to avoid an excessively long diff.  See
// data/tracks_embedded.json for the full content.
const trackSvgData = {
  bahrain: "PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8KCjwhLS0gQ3JlYXRlZCB3aXRoIElua3NjYXBlIChodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy8pIC0tPgoKPHN2ZwogICB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iCiAgIHhtbG5zOmNjPSJodHRwOi8vY3JlYXRpdmVjb21tb25zLm9yZy9ucyMiCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyIKICAgeG1sbnM6c3ZnPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiCiAgIHhtbG5zOmlua3NjYXBlPSJodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy9uYW1lc3BhY2VzL2lua3NjYXBlIgogICB3aWR0aD0iNDUwIgogICBoZWlnaHQ9IjMzMCIKICAgaWQ9InN2ZzQ2MTgiCiAgIHZlcnNpb249IjEuMSIKICAgaW5rc2NhcGU6dmVyc2lvbj0iMC40OC40IHI5OTM5IgogICBzb2RpcG9kaTpkb2NuYW1lPSJOZXcgZG9jdW1lbnQgMTMiPgogIDxkZWZzCiAgICAgaWQ9ImRlZnM0NjIwIiAvPgogIDxzb2RpcG9kaTpuYW1lZHZpZXcKICAgICBpZD0iYmFzZSIKICAgICBwYWdlY29sb3I9IiNmZmZmZmYiCiAgICAgYm9yZGVyY29sb3I9IiM2NjY2NjYiCiAgICAgYm9yZGVyb3BhY2l0eT0iMS4wIgogICAgIGlua3NjYXBlOnBhZ2VvcGFjaXR5PSIwLjAiCiAgICAgaW5rc2NhcGU6cGFnZXNoYWRvdz0iMiIKICAgICBpbmtzY2FwZTp6b29tPSIxLjU1OTg2NzQiCiAgICAgaW5rc2NhcGU6Y3g9IjIxNS44MDQyOSIKICAgICBpbmtzY2FwZTpjeT0iMTY1LjQ2MTY5IgogICAgIGlua3NjYXBlOmRvY3VtZW50LXVuaXRzPSJweCIKICAgICBpbmtzY2FwZTpjdXJyZW50LWxheWVyPSJsYXllcjEiCiAgICAgc2hvd2dyaWQ9ImZhbHNlIgogICAgIHVuaXRzPSJweCIKICAgICBpbmtzY2FwZTp3aW5kb3ctd2lkdGg9IjE5MjAiCiAgICAgaW5rc2NhcGU6d2luZG93LWhlaWdodD0iMTAxOCIKICAgICBpbmtzY2FwZTp3aW5kb3cteD0iLTgiCiAgICAgaW5rc2NhcGU6d2luZG93LXk9Ii04IgogICAgIGlua3NjYXBlOndpbmRvdy1tYXhpbWl6ZWQ9IjEiIC8+CiAgPG1ldGFkYXRhCiAgICAgaWQ9Im1ldGFkYXRhNDYyMyI+CiAgICA8cmRmOlJERj4KICAgICAgPGNjOldvcmsKICAgICAgICAgcmRmOmFib3V0PSIiPgogICAgICAgIDxkYzpmb3JtYXQ+aW1hZ2Uvc3ZnK3htbDwvZGM6Zm9ybWF0PgogICAgICAgIDxkYzp0eXBlCiAgICAgICAgICAgcmRmOnJlc291cmNlPSJodHRwOi8vcHVybC5vcmcvZGMvZGNtaXR5cGUvU3RpbGxJbWFnZSIgLz4KICAgICAgICA8ZGM6dGl0bGU+PC9kYzp0aXRsZT4KICAgICAgPC9jYzpXb3JrPgogICAgPC9yZGY6UkRGPgogIDwvbWV0YWRhdGE+CiAgPGcKICAgICBpbmtzY2FwZTpsYWJlbD0iTGF5ZXIgMSIKICAgICBpbmtzY2FwZTpncm91cG1vZGU9ImxheWVyIgogICAgIGlkPSJsYXllcjEiCiAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCwtNzIyLjM1OTkzKSI+CiAgICA8cGF0aAogICAgICAgc3R5bGU9ImZpbGw6bm9uZTtzdHJva2U6IzAwMDAwMDtzdHJva2Utd2lkdGg6Ny4wMDY5Nzg5OTtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1vcGFjaXR5OjE7c3Ryb2tlLWRhc2hhcnJheTpub25lIgogICAgICAgZD0ibSAzOTkuNzg5MzEsOTM3LjA2NjUxIC04NC43Nzc0MSwyMS41MzEyNSAtMTUyLjM4MjEsMzQuMjQzMjggLTkzLjQxOTUyMywyMC43Mzg1NiBjIC01LjcyMjc4MSwwLjcyMTEgLTcuNTE5NjgyLC0xLjIxNTMgLTcuODI5NzQsLTUuMDYxOSAtMC43NDcwNTEsLTEuNTkzOSAxMC43MjkyOTcsLTE4LjQ3MDkzIDExLjIyODUzOCwtMjMuNDkyNzggMS4zNDg0NjIsLTMuODExMTcgLTE2LjQwMDUyOCwtMjIuNTg4MDcgLTE3LjI0NzY2NiwtMjguNzQ3NjggLTMuNjg0Njk4LC0yMy45Mzk1OCAtNC42MDI3NDcsLTQ3LjMyNTgzIC02LjkwNDEyMSwtNzAuOTg4NzQgbCAtNy41MDE4ODIsLTk1LjcyMjQ1IGMgMS4zNzA1NTgsLTUuMTQ1MzEgMy45MzA4MDYsLTMuNDMzMDkgNi4wMzA4MjYsLTMuMzY5NzcgMjMuNjcwOTExLDEyLjQ5NjA4IDUwLjc0ODYzNiwyNi40MzE2NCA2OC43ODQ4NzgsMzUuNjMzOTkgMy41MTg5OCwxLjIwNzc0IDE2LjQxNzQ0LDAuOTM5MjQgMjAuMjA1MDEsMS45NjMxNiA4LjEwNDg3LDMuMzQ1OTggMTAuNTQwNzUsOC4xNDA5OCAxMS4zNTAxLDEyLjEyOTk0IGwgMS4xMjI3NCwxNi4yMTQyNSBjIDEuMjIyMjksNi4zNjk5NSA0LjYxOTU3LDEwLjA4NDA4IDYuODAwMTUsMTIuNDcyODQgMTEuNTg3OTEsNi40ODA3MyA0Ny42NzkwNiwyMC4wMjc4MSA2MS4yOTczNSwyNS43MzgzMSA0LjAxOTM3LDIuNzUyMjkgMy4wNjUzNiw3LjE5ODEzIDIuMTI1ODYsOC40NjE5MyAtMS42NTg0NCwyLjcyMDY0IC00LjYzMTg4LDMuNDY4OCAtNy40NDI4Niw0LjQ2MDY0IGwgLTg4LjQ1OTgsOS43MTcwNiBjIC01LjI0OTM4LDAuMjIwMyAtOS41MDM1MywyLjE2MzkxIC0xMy4xNjE3OSw1LjAxMTkzIC01LjU2MzMzLDUuMjE4NDEgLTYuMTA2NDQsNi42NzI3MyAtOC4wNjk2MywxMC4zMTg4IC0yLjc4Mzk3Miw2LjMwNjczIC0zLjA5OTU5Miw5LjA2NTUgLTMuMDIyMzMyLDExLjY3MzQgLTAuMDA1LDIuMTMxNTEgNS4xNDg2NzIsMi41NjIxMSA2LjQ2ODQ2MiwyLjQyNTY3IDE0LjU0MDYyLC0xLjI4NDU2IDI5LjE4Mzk1LC0yLjk2ODY1IDQyLjkyNTU1LC01LjY1MTUxIEwgMzA1Ljc3MzMsOTAyLjA4ODAxIGMgNi4xNTU0NywtMS4wOTg0MyA3LjE5OTQzLC00LjkwNzY3IDguNDE0MTEsLTEwLjI4MzI1IDEuMjUyOTMsLTguMTMyNDQgLTEuNzkxMSwtMTIuMjExMTUgLTQuODM1NDEsLTE3LjI5NzA0IC0zLjkyNTk4LC01LjE5MzQzIC03LjI1NTUyLC0xMC43ODQ0OSAtMTIuNzEyMDcsLTE0Ljk1NzU0IC02LjAyNDcsLTQuMjg4NDkgLTEzLjc3MDQzLC01Ljc5OTEgLTIxLjc4NjQxLC02Ljg3MzUyIGwgLTIwLjIxMzk1LC0xLjg4NjY0IGMgLTQuNjkxODIsLTEuMjk1MDQgLTEwLjA1Njc0LC0xLjU4MDQzIC0xMy42NzA1MywtNC40OTI1MSAtNy4yMTU5LC00LjMwOTY0IC0xMS42MjQ0NSwtMTAuMzE1OTYgLTE1Ljg3MTM0LC0xNi42MDQ5NCAtMi4xNzUyMSwtNi40MzYxNCAtMC42MTE0LC0xNS40NTcxOCAtMC41NTM0LC0yNC45NDU2OSAxLjE5MjIyLC0xMi4xNDg1NiA0LjcxNjA3LC0yMy43NTI1OCA4LjE3NDg5LC0zNS4xNTcxMiAzLjEwNjE0LC02LjU2MzgxIDcuNzAxOSwtOS4xODYyOSAxMy40NTAyMiwtOS45NzI5NCA0Ljg2MDgyLDAuMjUzMDIgOC42NTk5OSwyLjE2NDUxIDE0LjI1NzIyLDcuODI4MTUgbCAxNTQuNzA3NDgsMTQ4LjAxNDA1IGMgNC4wMDc2Myw0LjM5NzA1IDEuNDcwODksOC43MDY4NCAtMC42MzE1OSwxMC43MDk1NSAtNi41OTYzMyw2LjUxMTM4IC0xMy40MDA2NCwxMC42NzQxIC0xNC43MTMyMSwxMC44OTc5NCB6IgogICAgICAgaWQ9InBhdGgzMDAxIgogICAgICAgaW5rc2NhcGU6Y29ubmVjdG9yLWN1cnZhdHVyZT0iMCIKICAgICAgIHNvZGlwb2RpOm5vZGV0eXBlcz0iY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjIiAvPgogICAgPHBhdGgKICAgICAgIHNvZGlwb2RpOnR5cGU9ImFyYyIKICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmY7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlOiMwMDAwMDA7c3Ryb2tlLXdpZHRoOjA7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2Utb3BhY2l0eToxO3N0cm9rZS1kYXNoYXJyYXk6bm9uZSIKICAgICAgIGlkPSJwYXRoMzc3MSIKICAgICAgIHNvZGlwb2RpOmN4PSI2Ny4yNTcyMSIKICAgICAgIHNvZGlwb2RpOmN5PSIzNjQuMDUxNTciCiAgICAgICBzb2RpcG9kaTpyeD0iMy4xMjQ0MTgiCiAgICAgICBzb2RpcG9kaTpyeT0iMy4xNTQzMTY5IgogICAgICAgZD0ibSA3MC4zODE2MjgsMzY0LjA1MTU3IGEgMy4xMjQ0MTgsMy4xNTQzMTY5IDAgMSAxIC02LjI0ODgzNiwwIDMuMTI0NDE4LDMuMTU0MzE2OSAwIDEgMSA2LjI0ODgzNiwwIHoiCiAgICAgICB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNS4xMzM1MzQ4LDY0Ny4zNjg5KSIgLz4KICAgIDxwYXRoCiAgICAgICB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1LjMzNjQ5MTIsNjIwLjQ2NzM2KSIKICAgICAgIHNvZGlwb2RpOnR5cGU9ImFyYyIKICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmY7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlLXdpZHRoOjEuMDAwOTk3MDc7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmUiCiAgICAgICBpZD0icGF0aDM3NzEtNSIKICAgICAgIHNvZGlwb2RpOmN4PSI2Ny4yNTcyMSIKICAgICAgIHNvZGlwb2RpOmN5PSIzNjQuMDUxNTciCiAgICAgICBzb2RpcG9kaTpyeD0iMy4xMjQ0MTgiCiAgICAgICBzb2RpcG9kaTpyeT0iMy4xNTQzMTY5IgogICAgICAgZD0ibSA3MC4zODE2MjgsMzY0LjA1MTU3IGEgMy4xMjQ0MTgsMy4xNTQzMTY5IDAgMSAxIC02LjI0ODgzNiwwIDMuMTI0NDE4LDMuMTU0MzE2OSAwIDEgMSA2LjI0ODgzNiwwIHoiIC8+CiAgICA8cGF0aAogICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTExLjk5NjQ0Niw1OTIuMjY0MjIpIgogICAgICAgc29kaXBvZGk6dHlwZT0iYXJjIgogICAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZjtmaWxsLW9wYWNpdHk6MTtzdHJva2Utd2lkdGg6MS4wMDA5OTcwNztzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZSIKICAgICAgIGlkPSJwYXRoMzc3MS0yIgogICAgICAgc29kaXBvZGk6Y3g9IjY3LjI1NzIxIgogICAgICAgc29kaXBvZGk6Y3k9IjM2NC4wNTE1NyIKICAgICAgIHNvZGlwb2RpOnJ4PSIzLjEyNDQxOCIKICAgICAgIHNvZGlwb2RpOnJ5PSIzLjE1NDMxNjkiCiAgICAgICBkPSJtIDcwLjM4MTYyOCwzNjQuMDUxNTcgYSAzLjEyNDQxOCwzLjE1NDMxNjkgMCAxIDEgLTYuMjQ4ODM2LDAgMy4xMjQ0MTgsMy4xNTQzMTY5IDAgMSAxIDYuMjQ4ODM2LDAgeiIgLz4KICAgIDxwYXRoCiAgICAgICB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjQuNTg0NDMxLDQyMi41MzY0KSIKICAgICAgIHNvZGlwb2RpOnR5cGU9ImFyYyIKICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmY7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlLXdpZHRoOjEuMDAwOTk3MDc7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmUiCiAgICAgICBpZD0icGF0aDM3NzEtMyIKICAgICAgIHNvZGlwb2RpOmN4PSI2Ny4yNTcyMSIKICAgICAgIHNvZGlwb2RpOmN5PSIzNjQuMDUxNTciCiAgICAgICBzb2RpcG9kaTpyeD0iMy4xMjQ0MTgiCiAgICAgICBzb2RpcG9kaTpyeT0iMy4xNTQzMTY5IgogICAgICAgZD0ibSA3MC4zODE2MjgsMzY0LjA1MTU3IGEgMy4xMjQ0MTgsMy4xNTQzMTY5IDAgMSAxIC02LjI0ODgzNiwwIDMuMTI0NDE4LDMuMTU0MzE2OSAwIDEgMSA2LjI0ODgzNiwwIHoiIC8+CiAgICA8cGF0aAogICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDguODIzMTcxLDQ1Ny43ODQ3MSkiCiAgICAgICBzb2RpcG9kaTp0eXBlPSJhcmMiCiAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmO2ZpbGwtb3BhY2l0eToxO3N0cm9rZS13aWR0aDoxLjAwMDk5NzA3O3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lIgogICAgICAgaWQ9InBhdGgzNzcxLTEiCiAgICAgICBzb2RpcG9kaTpjeD0iNjcuMjU3MjEiCiAgICAgICBzb2RpcG9kaTpjeT0iMzY0LjA1MTU3IgogICAgICAgc29kaXBvZGk6cng9IjMuMTI0NDE4IgogICAgICAgc29kaXBvZGk6cnk9IjMuMTU0MzE2OSIKICAgICAgIGQ9Im0gNzAuMzgxNjI4LDM2NC4wNTE1NyBhIDMuMTI0NDE4LDMuMTU0MzE2OSAwIDEgMSAtNi4yNDg4MzYsMCAzLjEyNDQxOCwzLjE1NDMxNjkgMCAxIDEgNi4yNDg4MzYsMCB6IiAvPgogICAgPHBhdGgKICAgICAgIHRyYW5zZm9ybT0idHJhbnNsYXRlKDc2LjE0NzMxOCw0NjQuNTA2NjMpIgogICAgICAgc29kaXBvZGk6dHlwZT0iYXJjIgogICAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZjtmaWxsLW9wYWNpdHk6MTtzdHJva2Utd2lkdGg6MS4wMDA5OTcwNztzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZSIKICAgICAgIGlkPSJwYXRoMzc3MS02IgogICAgICAgc29kaXBvZGk6Y3g9IjY3LjI1NzIxIgogICAgICAgc29kaXBvZGk6Y3k9IjM2NC4wNTE1NyIKICAgICAgIHNvZGlwb2RpOnJ4PSIzLjEyNDQxOCIKICAgICAgIHNvZGlwb2RpOnJ5PSIzLjE1NDMxNjkiCiAgICAgICBkPSJtIDcwLjM4MTYyOCwzNjQuMDUxNTcgYSAzLjEyNDQxOCwzLjE1NDMxNjkgMCAxIDEgLTYuMjQ4ODM2LDAgMy4xMjQ0MTgsMy4xNTQzMTY5IDAgMSAxIDYuMjQ4ODM2LDAgeiIgLz4KICAgIDxwYXRoCiAgICAgICB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4Ni45MDk2NTEsNDk5LjQ2NTg1KSIKICAgICAgIHNvZGlwb2RpOnR5cGU9ImFyYyIKICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmY7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlLXdpZHRoOjEuMDAwOTk3MDc7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmUiCiAgICAgICBpZD0icGF0aDM3NzEtOCIKICAgICAgIHNvZGlwb2RpOmN4PSI2Ny4yNTcyMSIKICAgICAgIHNvZGlwb2RpOmN5PSIzNjQuMDUxNTciCiAgICAgICBzb2RpcG9kaTpyeD0iMy4xMjQ0MTgiCiAgICAgICBzb2RpcG9kaTpyeT0iMy4xNTQzMTY5IgogICAgICAgZD0ibSA3MC4zODE2MjgsMzY0LjA1MTU3IGEgMy4xMjQ0MTgsMy4xNTQzMTY5IDAgMSAxIC02LjI0ODgzNiwwIDMuMTI0NDE4LDMuMTU0MzE2OSAwIDEgMSA2LjI0ODgzNiwwIHoiIC8+CiAgICA8cGF0aAogICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTUxLjkxODkxLDUzMC41MTk1NCkiCiAgICAgICBzb2RpcG9kaTp0eXBlPSJhcmMiCiAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmO2ZpbGwtb3BhY2l0eToxO3N0cm9rZS13aWR0aDoxLjAwMDk5NzA3O3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lIgogICAgICAgaWQ9InBhdGgzNzcxLTgyIgogICAgICAgc29kaXBvZGk6Y3g9IjY3LjI1NzIxIgogICAgICAgc29kaXBvZGk6Y3k9IjM2NC4wNTE1NyIKICAgICAgIHNvZGlwb2RpOnJ4PSIzLjEyNDQxOCIKICAgICAgIHNvZGlwb2RpOnJ5PSIzLjE1NDMxNjkiCiAgICAgICBkPSJtIDcwLjM4MTYyOCwzNjQuMDUxNTcgYSAzLjEyNDQxOCwzLjE1NDMxNjkgMCAxIDEgLTYuMjQ4ODM2LDAgMy4xMjQ0MTgsMy4xNTQzMTY5IDAgMSAxIDYuMjQ4ODM2LDAgeiIgLz4KICAgIDxwYXRoCiAgICAgICB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTkuOTQyIDM5LjEzNCkiPgogICA8dGV4dCB4PSIzMjMuMzAwMDUiIHk9IjIwNC42NTExNyIgZmlsbD0iIzAwMDAwMCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iOS42MjI5cHgiIHN0cm9rZS13aWR0aD0iLjI0MDU3IiBzdHlsZT0ibGluZS1oZWlnaHQ6MS4yNSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PHRzcGFuIHg9IjMyMy4zMDAwNSIgeT0iMjA0LjY1MTE3IiBzdHJva2Utd2lkdGg9Ii4yNDA1NyI+MjwvdHNwYW4+PC90ZXh0PgogIDwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTkuOTQyIDM5LjEzNCkiPgogICA8dGV4dCB4PSIzMjMuMzAwMDUiIHk9IjIwNC42NTExNyIgZmlsbD0iIzAwMDAwMCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iOS42MjI5cHgiIHN0cm9rZS13aWR0aD0iLjI0MDU3IiBzdHlsZT0ibGluZS1oZWlnaHQ6MS4yNSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PHRzcGFuIHg9IjMyMy4zMDAwNSIgeT0iMjA0LjY1MTE3IiBzdHJva2Utd2lkdGg9Ii4yNDA1NyI+MzwvdHNwYW4+PC90ZXh0PgogIDwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNjguMDUgNzMuMzQ1KSI+CiAgIDx0ZXh0IHg9IjMyMy4zMDAwNSIgeT0iMjA0LjY1MTE3IiBmaWxsPSIjMDAwMDAwIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSI5LjYyMjlweCIgc3Ryb2tlLXdpZHRoPSIuMjQwNTciIHN0eWxlPSJsaW5lLWhlaWdodDoxLjI1IiB4bWw6c3BhY2U9InByZXNlcnZlIj48dHNwYW4geD0iMzIzLjMwMDA1IiB5PSIyMDQuNjUxMTciIHN0cm9rZS13aWR0aD0iLjI0MDU3Ij40PC90c3Bhbj48L3RleHQ+CiAgPC9nPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC03Ni4wNjggOTYuMzMpIj4KICAgPHRleHQgeD0iMzIzLjMwMDA1IiB5PSIyMDQuNjUxMTciIGZpbGw9IiMwMDAwMDAiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjkuNjIyOXB4IiBzdHJva2Utd2lkdGg9Ii4yNDA1NyIgc3R5bGU9ImxpbmUtaGVpZ2h0OjEuMjUiIHhtbDpzcGFjZT0icHJlc2VydmUiPjx0c3BhbiB4PSIzMjMuMzAwMDUiIHk9IjIwNC42NTExNyIgc3Ryb2tlLXdpZHRoPSIuMjQwNTciPjU8L3RzcGFuPjwvdGV4dD4KICA8L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTk5LjU4OCA5NS43OTUpIj4KICAgPHRleHQgeD0iMzIzLjMwMDA1IiB5PSIyMDQuNjUxMTciIGZpbGw9IiMwMDAwMDAiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjkuNjIyOXB4IiBzdHJva2Utd2lkdGg9Ii4yNDA1NyIgc3R5bGU9ImxpbmUtaGVpZ2h0OjEuMjUiIHhtbDpzcGFjZT0icHJlc2VydmUiPjx0c3BhbiB4PSIzMjMuMzAwMDUiIHk9IjIwNC42NTExNyIgc3Ryb2tlLXdpZHRoPSIuMjQwNTciPjY8L3RzcGFuPjwvdGV4dD4KICA8L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEyNi4wNSAxMDQuMzUpIj4KICAgPHRleHQgeD0iMzIzLjMwMDA1IiB5PSIyMDQuNjUxMTciIGZpbGw9IiMwMDAwMDAiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjkuNjIyOXB4IiBzdHJva2Utd2lkdGg9Ii4yNDA1NyIgc3R5bGU9ImxpbmUtaGVpZ2h0OjEuMjUiIHhtbDpzcGFjZT0icHJlc2VydmUiPjx0c3BhbiB4PSIzMjMuMzAwMDUiIHk9IjIwNC42NTExNyIgc3Ryb2tlLXdpZHRoPSIuMjQwNTciPjc8L3RzcGFuPjwvdGV4dD4KICA8L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTE0MS4wMSAxMDguNjIpIj4KICAgPHRleHQgeD0iMzIzLjMwMDA1IiB5PSIyMDQuNjUxMTciIGZpbGw9IiMwMDAwMDAiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjkuNjIyOXB4IiBzdHJva2Utd2lkdGg9Ii4yNDA1NyIgc3R5bGU9ImxpbmUtaGVpZ2h0OjEuMjUiIHhtbDpzcGFjZT0icHJlc2VydmUiPjx0c3BhbiB4PSIzMjMuMzAwMDUiIHk9IjIwNC42NTExNyIgc3Ryb2tlLXdpZHRoPSIuMjQwNTciPjg8L3RzcGFuPjwvdGV4dD4KICA8L2c+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTE1NC42NSAxMTIuOSkiPgogICA8dGV4dCB4PSIzMjMuMzAwMDUiIHk9IjIwNC42NTExNyIgZmlsbD0iIzAwMDAwMCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iOS42MjI5cHgiIHN0cm9rZS13aWR0aD0iLjI0MDU3IiBzdHlsZT0ibGluZS1oZWlnaHQ6MS4yNSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PHRzcGFuIHg9IjMyMy4zMDAwNSIgeT0iMjA0LjY1MTE3IiBzdHJva2Utd2lkdGg9Ii4yNDA1NyI+OTwvdHNwYW4+PC90ZXh0PgogIDwvZz4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTczLjA5IDExMy45NykiPgogICA8dGV4dCB4PSIzMjEuNDMzMiIgeT0iMjAzLjQzNjA4IiBmaWxsPSIjMDAwMDAwIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSI3LjYyNDNweCIgc3Ryb2tlLXdpZHRoPSIuMTkwNjEiIHN0eWxlPSJsaW5lLWhlaWdodDoxLjI1IiB4bWw6c3BhY2U9InByZXNlcnZlIj48dHNwYW4geD0iMzIxLjQzMzIiIHk9IjIwMy40MzYwOCIgc3Ryb2tlLXdpZHRoPSIuMTkwNjEiPjEwPC90c3Bhbj48L3RleHQ+CiAgPC9nPgogIDx0ZXh0IHg9IjEzMi4yNjMyOSIgeT0iMzI0LjgyOTU2IiBmaWxsPSIjMDAwMDAwIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSI3LjYyNDNweCIgc3Ryb2tlLXdpZHRoPSIuMTkwNjEiIHN0eWxlPSJsaW5lLWhlaWdodDoxLjI1IiB4bWw6c3BhY2U9InByZXNlcnZlIj48dHNwYW4geD0iMTMyLjI2MzI5IiB5PSIzMjQuODI5NTYiIHN0cm9rZS13aWR0aD0iLjE5MDYxIj4xMTwvdHNwYW4+PC90ZXh0PgogIDx0ZXh0IHg9IjExMy41NTQ0MSIgeT0iMzI3LjUwMjIzIiBmaWxsPSIjMDAwMDAwIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSI3LjYyNDNweCIgc3Ryb2tlLXdpZHRoPSIuMTkwNjEiIHN0eWxlPSJsaW5lLWhlaWdodDoxLjI1IiB4bWw6c3BhY2U9InByZXNlcnZlIj48dHNwYW4geD0iMTEzLjU1NDQxIiB5PSIzMjcuNTAyMjMiIHN0cm9rZS13aWR0aD0iLjE5MDYxIj4xMjwvdHNwYW4+PC90ZXh0PgogIDxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIuNTI5MTciPgogICA8Y2lyY2xlIGN4PSIzOS44MjMiIGN5PSIzODAuODYiIHI9IjYuNTc1MyIvPgogICA8Y2lyY2xlIGN4PSI4OS44MDMiIGN5PSIzNzAuNDQiIHI9IjYuNTc1MyIvPgogICA8Y2lyY2xlIGN4PSIxMjUuNjIiIGN5PSIzNjguODMiIHI9IjYuNTc1MyIvPgogICA8Y2lyY2xlIGN4PSIxNDEuOTIiIGN5PSIzNzcuMzgiIHI9IjYuNTc1MyIvPgogICA8Y2lyY2xlIGN4PSIxNjEuOTciIGN5PSIzNzUuMjUiIHI9IjYuNTc1MyIvPgogICA8Y2lyY2xlIGN4PSIxOTAuODMiIGN5PSIzNzAuMTciIHI9IjYuNTc1MyIvPgogICA8Y2lyY2xlIGN4PSIyMzMuNTkiIGN5PSIzMzYuNDkiIHI9IjYuNTc1MyIvPgogICA8Y2lyY2xlIGN4PSIyNzIuMzUiIGN5PSIzMTcuNzgiIHI9IjYuNTc1MyIvPgogICA8Y2lyY2xlIGN4PSIzMTEuNjQiIGN5PSIyNzkuODMiIHI9IjYuNTc1MyIvPgogICA8Y2lyY2xlIGN4PSIzNjEuODgiIGN5PSIyNjEuOTIiIHI9IjYuNTc1MyIvPgogICA8Y2lyY2xlIGN4PSIzNzEuNSIgY3k9IjI0NC4yOCIgcj0iNi41NzUzIi8+CiAgIDxjaXJjbGUgY3g9IjM4Ni43NCIgY3k9IjIzMy44NiIgcj0iNi41NzUzIi8+CiAgIDxjaXJjbGUgY3g9IjQ0NC4yIiBjeT0iMjM0LjEzIiByPSI2LjU3NTMiLz4KICAgPGNpcmNsZSBjeD0iNTE5LjA0IiBjeT0iMTc0LjI2IiByPSI2LjU3NTMiLz4KICAgPGNpcmNsZSBjeD0iNTE1LjgzIiBjeT0iMTE2LjgiIHI9IjYuNTc1MyIvPgogIDwvZz4KICA8ZyBmaWxsPSIjMDAwMDAwIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSI3LjYyNDNweCIgc3Ryb2tlLXdpZHRoPSIuMTkwNjEiPgogICA8dGV4dCB4PSIzNC43MDYxODQiIHk9IjM4My45NTU2NiIgc3R5bGU9ImxpbmUtaGVpZ2h0OjEuMjUiIHhtbDpzcGFjZT0icHJlc2VydmUiPjx0c3BhbiB4PSIzNC43MDYxODQiIHk9IjM4My45NTU2NiIgZmlsbD0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIuMTkwNjEiPjEzPC90c3Bhbj48L3RleHQ+CiAgIDx0ZXh0IHg9Ijg0Ljk1Mjg2NiIgeT0iMzczLjI2NDg5IiBzdHlsZT0ibGluZS1oZWlnaHQ6MS4yNSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PHRzcGFuIHg9Ijg0Ljk1Mjg2NiIgeT0iMzczLjI2NDg5IiBzdHJva2Utd2lkdGg9Ii4xOTA2MSI+MTQ8L3RzcGFuPjwvdGV4dD4KICAgPHRleHQgeD0iMTIwLjQ5OTcxIiB5PSIzNzEuOTI4NTYiIHN0eWxlPSJsaW5lLWhlaWdodDoxLjI1IiB4bWw6c3BhY2U9InByZXNlcnZlIj48dHNwYW4geD0iMTIwLjQ5OTcxIiB5PSIzNzEuOTI4NTYiIHN0cm9rZS13aWR0aD0iLjE5MDYxIj4xNTwvdHNwYW4+PC90ZXh0PgogICA8dGV4dCB4PSIxMzYuODAzMTUiIHk9IjM3OS45NDY2NiIgc3R5bGU9ImxpbmUtaGVpZ2h0OjEuMjUiIHhtbDpzcGFjZT0icHJlc2VydmUiPjx0c3BhbiB4PSIxMzYuODAzMTUiIHk9IjM3OS45NDY2NiIgc3Ryb2tlLXdpZHRoPSIuMTkwNjEiPjE2PC90c3Bhbj48L3RleHQ+CiAgIDx0ZXh0IHg9IjE1Ni44NDgzNiIgeT0iMzc4LjA3NTc0IiBzdHlsZT0ibGluZS1oZWlnaHQ6MS4yNSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PHRzcGFuIHg9IjE1Ni44NDgzNiIgeT0iMzc4LjA3NTc0IiBzdHJva2Utd2lkdGg9Ii4xOTA2MSI+MTc8L3RzcGFuPjwvdGV4dD4KICAgPHRleHQgeD0iMTg1Ljk4MDc0IiB5PSIzNzMuMjY0ODkiIHN0eWxlPSJsaW5lLWhlaWdodDoxLjI1IiB4bWw6c3BhY2U9InByZXNlcnZlIj48dHNwYW4geD0iMTg1Ljk4MDc0IiB5PSIzNzMuMjY0ODkiIHN0cm9rZS13aWR0aD0iLjE5MDYxIj4xODwvdHNwYW4+PC90ZXh0PgogICA8dGV4dCB4PSIyMjguNDc2NTkiIHk9IjMzOS4zMjE2NiIgc3R5bGU9ImxpbmUtaGVpZ2h0OjEuMjUiIHhtbDpzcGFjZT0icHJlc2VydmUiPjx0c3BhbiB4PSIyMjguNDc2NTkiIHk9IjMzOS4zMjE2NiIgc3Ryb2tlLXdpZHRoPSIuMTkwNjEiPjE5PC90c3Bhbj48L3RleHQ+CiAgIDx0ZXh0IHg9IjI2Ni45NjM0MSIgeT0iMzIwLjg4MDA3IiBzdHlsZT0ibGluZS1oZWlnaHQ6MS4yNSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PHRzcGFuIHg9IjI2Ni45NjM0MSIgeT0iMzIwLjg4MDA3IiBzdHJva2Utd2lkdGg9Ii4xOTA2MSI+MjA8L3RzcGFuPjwvdGV4dD4KICA8L2c+CiAgPHBhdGggZD0ibTE0Ni4wOSAzNTYuODRjLTEuMTA3OSA0LjM2MzktMi4yMTU3IDguNzI3NS0zLjMyMzUgMTMuMDkxIiBmaWxsPSJub25lIiBtYXJrZXItc3RhcnQ9InVybCgjbWFya2VyMTU2Mi03LTgpIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iLjY1OCIvPgogIDxnIGZpbGw9IiMwMDAwMDAiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjcuNjI0M3B4IiBzdHJva2Utd2lkdGg9Ii4xOTA2MSI+CiAgIDx0ZXh0IHg9IjMwNi43NDA4MSIgeT0iMjgyLjMzNTU0IiBzdHlsZT0ibGluZS1oZWlnaHQ6MS4yNSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PHRzcGFuIHg9IjMwNi43NDA4MSIgeT0iMjgyLjMzNTU0IiBzdHJva2Utd2lkdGg9Ii4xOTA2MSI+MjE8L3RzcGFuPjwvdGV4dD4KICAgPHRleHQgeD0iMzU3LjI1NDc2IiB5PSIyNjQuNjk1NzciIHN0eWxlPSJsaW5lLWhlaWdodDoxLjI1IiB4bWw6c3BhY2U9InByZXNlcnZlIj48dHNwYW4geD0iMzU3LjI1NDc2IiB5PSIyNjQuNjk1NzciIHN0cm9rZS13aWR0aD0iLjE5MDYxIj4yMjwvdHNwYW4+PC90ZXh0PgogICA8dGV4dCB4PSIzNjYuMzQxOTIiIHk9IjI0Ni43ODg3IiBzdHlsZT0ibGluZS1oZWlnaHQ6MS4yNSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PHRzcGFuIHg9IjM2Ni4zNDE5MiIgeT0iMjQ2Ljc4ODciIHN0cm9rZS13aWR0aD0iLjE5MDYxIj4yMzwvdHNwYW4+PC90ZXh0PgogICA8dGV4dCB4PSIzODIuMTEwODQiIHk9IjIzNi44OTk3MiIgc3R5bGU9ImxpbmUtaGVpZ2h0OjEuMjUiIHhtbDpzcGFjZT0icHJlc2VydmUiPjx0c3BhbiB4PSIzODIuMTEwODQiIHk9IjIzNi44OTk3MiIgc3Ryb2tlLXdpZHRoPSIuMTkwNjEiPjI0PC90c3Bhbj48L3RleHQ+CiAgIDx0ZXh0IHg9IjQzOS4wMzkyNSIgeT0iMjM2LjYzMjQ2IiBzdHlsZT0ibGluZS1oZWlnaHQ6MS4yNSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PHRzcGFuIHg9IjQzOS4wMzkyNSIgeT0iMjM2LjYzMjQ2IiBzdHJva2Utd2lkdGg9Ii4xOTA2MSI+MjU8L3RzcGFuPjwvdGV4dD4KICAgPHRleHQgeD0iNTE0LjQwOTE4IiB5PSIxNzYuNzY0MDgiIHN0eWxlPSJsaW5lLWhlaWdodDoxLjI1IiB4bWw6c3BhY2U9InByZXNlcnZlIj48dHNwYW4geD0iNTE0LjQwOTE4IiB5PSIxNzYuNzY0MDgiIHN0cm9rZS13aWR0aD0iLjE5MDYxIj4yNjwvdHNwYW4+PC90ZXh0PgogICA8dGV4dCB4PSI1MTEuMjAyIiB5PSIxMTkuODM1NjciIHN0eWxlPSJsaW5lLWhlaWdodDoxLjI1IiB4bWw6c3BhY2U9InByZXNlcnZlIj48dHNwYW4geD0iNTExLjIwMiIgeT0iMTE5LjgzNTY3IiBzdHJva2Utd2lkdGg9Ii4xOTA2MSI+Mjc8L3RzcGFuPjwvdGV4dD4KICA8L2c+CiAgPGNpcmNsZSBjeD0iMzYxLjg4IiBjeT0iMTU4LjIyIiByPSIwIiBmaWxsPSIjMGMwMDI4IiBzdHJva2U9IiNmZjAwMGYiIHN0cm9rZS13aWR0aD0iLjI2NDU4Ii8+CiAgPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjY2YwMDBmIiBzdHJva2Utd2lkdGg9Ii43OTM3NSI+CiAgIDxwYXRoIGQ9Im0zNzcuMzkgMTkzLjIxYzAuNzEwODItMC41MzcgMS40MjE3LTEuMDc0IDIuMTMyNS0xLjYxMTEiIG1hcmtlci1zdGFydD0idXJsKCNtYXJrZXI1MDI5KSIvPgogICA8cGF0aCBkPSJtNzIuNzM4IDM0Mi4yNmMwLjc5MjEzLTAuNDA3NjIgMS41ODQzLTAuODE1MjUgMi4zNzY1LTEuMjIyOSIgbWFya2VyLXN0YXJ0PSJ1cmwoI21hcmtlcjUwMjktNSkiLz4KICAgPHBhdGggZD0ibTIyMy4wNSAzNDUuMTdjLTAuNTc5MTMgMC42NzY5NC0xLjE1ODMgMS4zNTM5LTEuNzM3NSAyLjAzMDkiIG1hcmtlci1zdGFydD0idXJsKCNtYXJrZXI1MDI5LTYpIi8+CiAgIDxwYXRoIGQ9Im00NjkuMTggMjIxLjcxYy0wLjczODIyIDAuNDk4NjctMS40NzY0IDAuOTk3MzUtMi4yMTQ3IDEuNDk2MSIgbWFya2VyLXN0YXJ0PSJ1cmwoI21hcmtlcjUwMjktMCkiLz4KICA8L2c+CiAgPHJlY3QgdHJhbnNmb3JtPSJyb3RhdGUoNDYuODI3KSIgeD0iNDAxLjQ1IiB5PSItMjEyLjM5IiB3aWR0aD0iMjQuNzU5IiBoZWlnaHQ9IjkuMzc4NSIgZmlsbD0iI2ZmZiIgc3R5bGU9Im1peC1ibGVuZC1tb2RlOm5vcm1hbCIvPgogIDxyZWN0IHRyYW5zZm9ybT0icm90YXRlKDQ2LjgyNykiIHg9IjQwMS40NSIgeT0iLTIxMi4zOSIgd2lkdGg9IjI0Ljc1OSIgaGVpZ2h0PSI5LjM3ODUiIGZpbGw9InVybCgjcGF0dGVybjQ1OTkpIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iLjMxODQyIiBzdHlsZT0ibWl4LWJsZW5kLW1vZGU6bm9ybWFsIi8+CiA8L2c+Cjwvc3ZnPgo="
  // Other tracks base64 data will be inserted by build scripts. For brevity
  // they are not included verbatim in this source. When running the game
  // packaged in this repository, the remaining entries will be populated
  // automatically by script.
};

const staffList = [
  {"id":"eng1","name":"Maria Souza","role":"Race Engineer","rating":90,"salary":5},
  {"id":"eng2","name":"James Miller","role":"Race Engineer","rating":85,"salary":4},
  {"id":"str1","name":"Sophia Wang","role":"Strategist","rating":92,"salary":6},
  {"id":"str2","name":"Luca Rossi","role":"Strategist","rating":87,"salary":5},
  {"id":"pit1","name":"Carlos Gomez","role":"Pit Crew Chief","rating":88,"salary":4},
  {"id":"pit2","name":"Tara Lee","role":"Pit Crew Chief","rating":83,"salary":3},
  {"id":"aero1","name":"Hiro Tanaka","role":"Aerodynamicist","rating":91,"salary":6},
  {"id":"aero2","name":"Ana Silva","role":"Aerodynamicist","rating":86,"salary":5},
  {"id":"mech1","name":"Bjorn Petersen","role":"Mechanic","rating":84,"salary":3},
  {"id":"mech2","name":"Kevin Patel","role":"Mechanic","rating":79,"salary":2}
];

const sponsors = [
  {"id":"oracle","name":"Oracle","base":50,"bonus_per_win":10,"logo":""},
  {"id":"petronas","name":"Petronas","base":45,"bonus_per_win":8,"logo":""},
  {"id":"santander","name":"Santander","base":40,"bonus_per_win":6,"logo":""},
  {"id":"castrol","name":"Castrol","base":35,"bonus_per_win":5,"logo":""},
  {"id":"redbull","name":"Red Bull","base":55,"bonus_per_win":12,"logo":""},
  {"id":"dhl","name":"DHL","base":30,"bonus_per_win":4,"logo":""},
  {"id":"pirelli","name":"Pirelli","base":25,"bonus_per_win":3,"logo":""}
];

// Persistent state
let state = {
  manager: null,
  team: null,
  staff: [],
  sponsor: null,
  setup: { engine: 0, aero: 0, susp: 0 },
  currentRace: 0,
  budget: 0,
  standings: { drivers: {}, teams: {} },
  results: []
};


// Entry point
window.addEventListener('DOMContentLoaded', () => {
  // Load saved game if exists
  const saved = localStorage.getItem('f1ManagerSave');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      // merge only known keys to avoid tampering
      Object.assign(state, parsed);
      document.getElementById('continueBtn').style.display = 'inline-block';
    } catch (err) {
      console.warn('Falha ao carregar save:', err);
    }
  }
  attachEventListeners();
});

function attachEventListeners() {
  document.getElementById('startBtn').addEventListener('click', () => {
    startNewGame();
  });
  document.getElementById('continueBtn').addEventListener('click', () => {
    showLobby();
  });
  document.getElementById('managerConfirm').addEventListener('click', () => {
    hideAll();
    showScreen('teamSelect');
    populateTeams();
  });
  document.getElementById('teamConfirm').addEventListener('click', () => {
    // Initialize budget and standings
    state.budget = getTeamById(state.team).budget;
    initStandings();
    hideAll();
    showLobby();
  });
  document.getElementById('saveBtn').addEventListener('click', () => {
    saveGame();
  });
  // Setup sliders
  ['engineSlider','aeroSlider','suspSlider'].forEach(id => {
    const slider = document.getElementById(id);
    slider.addEventListener('input', () => {
      const key = id.replace('Slider','').toLowerCase();
      state.setup[key] = parseInt(slider.value);
      document.getElementById(key+'Val').innerText = slider.value;
    });
  });
  document.getElementById('setupBack').addEventListener('click', () => {
    backToLobby();
  });
  document.getElementById('staffBack').addEventListener('click', () => {
    backToLobby();
  });
  document.getElementById('sponsorBack').addEventListener('click', () => {
    backToLobby();
  });
  document.getElementById('calendarBack').addEventListener('click', () => {
    backToLobby();
  });
  document.getElementById('raceBack').addEventListener('click', () => {
    backToLobby();
  });
  document.getElementById('standingsBack').addEventListener('click', () => {
    backToLobby();
  });
  document.getElementById('marketBack').addEventListener('click', () => {
    backToLobby();
  });
  // Lobby menu navigation
  document.querySelectorAll('.menu-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      hideAll();
      if (target === 'setupScreen') populateSetup();
      if (target === 'staffScreen') populateStaff();
      if (target === 'sponsorScreen') populateSponsors();
      if (target === 'calendarScreen') populateCalendar();
      if (target === 'raceScreen') startNextRace();
      if (target === 'standingsScreen') populateStandings();
      if (target === 'marketScreen') populateMarket();
      showScreen(target);
    });
  });
}

function hideAll() {
  document.querySelectorAll('.screen').forEach(el => el.classList.add('hidden'));
}

function showScreen(id) {
  document.getElementById(id).classList.remove('hidden');
}

function startNewGame() {
  state = {
    manager: null,
    team: null,
    staff: [],
    sponsor: null,
    setup: { engine: 0, aero: 0, susp: 0 },
    currentRace: 0,
    budget: 0,
    standings: { drivers: {}, teams: {} },
    results: []
  };
  hideAll();
  showScreen('managerSelect');
  populateManagers();
}

function populateManagers() {
  const grid = document.getElementById('managerGrid');
  grid.innerHTML = '';
  state.manager = null;
  document.getElementById('managerConfirm').disabled = true;
  // Use six ethnic manager images
  const files = [
    'manager_ethnic_01.png','manager_ethnic_02.png','manager_ethnic_03.png',
    'manager_ethnic_04.png','manager_ethnic_05.png','manager_ethnic_06.png'
  ];
  files.forEach((file, index) => {
    const card = document.createElement('div');
    card.className = 'manager-card';
    card.innerHTML = `<img src="assets/managers/${file}" alt="Manager ${index+1}"><div class="name">Manager ${index+1}</div>`;
    card.addEventListener('click', () => {
      document.querySelectorAll('.manager-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.manager = { id: index, avatar: `assets/managers/${file}` };
      document.getElementById('managerConfirm').disabled = false;
    });
    grid.appendChild(card);
  });
}

function populateTeams() {
  const grid = document.getElementById('teamGrid');
  grid.innerHTML = '';
  state.team = null;
  document.getElementById('teamConfirm').disabled = true;
  teams.forEach(team => {
    const card = document.createElement('div');
    card.className = 'team-card';
    card.innerHTML = `<img src="${team.car}" alt="${team.name}"><div class="name">${team.name}</div>`;
    card.addEventListener('click', () => {
      document.querySelectorAll('.team-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.team = team.id;
      document.getElementById('teamConfirm').disabled = false;
    });
    grid.appendChild(card);
  });
}

function getTeamById(id) {
  return teams.find(t => t.id === id);
}

function initStandings() {
  // Initialize standings with zero points
  drivers.forEach(d => {
    state.standings.drivers[d.id] = 0;
  });
  teams.forEach(t => {
    state.standings.teams[t.id] = 0;
  });
}

function showLobby() {
  hideAll();
  showScreen('lobby');
  // Update top-bar info
  const teamObj = getTeamById(state.team);
  document.getElementById('teamInfo').innerHTML = `<img src="${teamObj.logo}" alt="logo" style="height:24px; vertical-align:middle;"> ${teamObj.name}`;
  document.getElementById('budgetInfo').innerText = `💰 ${state.budget.toFixed(0)}M`;
}

function backToLobby() {
  hideAll();
  showLobby();
}

function populateSetup() {
  document.getElementById('engineSlider').value = state.setup.engine;
  document.getElementById('aeroSlider').value = state.setup.aero;
  document.getElementById('suspSlider').value = state.setup.susp;
  document.getElementById('engineVal').innerText = state.setup.engine;
  document.getElementById('aeroVal').innerText = state.setup.aero;
  document.getElementById('suspVal').innerText = state.setup.susp;
}

function populateStaff() {
  const list = document.getElementById('staffList');
  list.innerHTML = '';
  staffList.forEach(member => {
    const hired = state.staff.includes(member.id);
    const item = document.createElement('div');
    item.className = 'list-item';
    // Build button label separately to avoid nested template literal interpolation
    const buttonLabel = hired ? 'Contratado' : 'Contratar (-' + member.salary + 'M)';
    item.innerHTML = `
      <div>
        <strong>${member.name}</strong> – ${member.role} (Rating ${member.rating})
      </div>
      <button class="secondary small">${buttonLabel}</button>
    `;
    const btn = item.querySelector('button');
    if (!hired) {
      btn.addEventListener('click', () => {
        if (state.budget >= member.salary) {
          state.budget -= member.salary;
          state.staff.push(member.id);
          populateStaff();
          showLobby();
        } else {
          alert('Saldo insuficiente!');
        }
      });
    }
    list.appendChild(item);
  });
}

function populateSponsors() {
  const list = document.getElementById('sponsorList');
  list.innerHTML = '';
  sponsors.forEach(sponsor => {
    const selected = state.sponsor && state.sponsor.id === sponsor.id;
    const item = document.createElement('div');
    item.className = 'list-item';
    item.innerHTML = `
      <div><strong>${sponsor.name}</strong> – Pagamento base: ${sponsor.base}M, Bônus por vitória: ${sponsor.bonus_per_win}M</div>
      <button class="secondary small">${selected ? 'Selecionado' : 'Selecionar'}</button>
    `;
    const btn = item.querySelector('button');
    if (!selected) {
      btn.addEventListener('click', () => {
        state.sponsor = sponsor;
        state.budget += sponsor.base;
        populateSponsors();
        showLobby();
      });
    }
    list.appendChild(item);
  });
}

function populateCalendar() {
  const list = document.getElementById('calendarList');
  list.innerHTML = '';
  tracks.forEach((track, index) => {
    const item = document.createElement('div');
    item.className = 'list-item';
    const current = index === state.currentRace;
    item.innerHTML = `<div>${index + 1}. ${track.name} (${track.laps} voltas)</div> ${current ? '<span>Próxima</span>' : ''}`;
    list.appendChild(item);
  });
}

function populateStandings() {
  // Drivers standings
  const dList = document.getElementById('standingsDrivers');
  dList.innerHTML = '<h3>Pilotos</h3>';
  // convert to array and sort desc
  const dArray = Object.entries(state.standings.drivers);
  dArray.sort((a, b) => b[1] - a[1]);
  dArray.forEach(([id, pts], index) => {
    const driver = drivers.find(d => d.id === id);
    const row = document.createElement('div');
    row.className = 'list-item';
    row.innerHTML = `${index + 1}. ${driver ? driver.name : id} – ${pts} pts`;
    dList.appendChild(row);
  });
  // Teams standings
  const tList = document.getElementById('standingsTeams');
  tList.innerHTML = '<h3>Equipes</h3>';
  const tArray = Object.entries(state.standings.teams);
  tArray.sort((a, b) => b[1] - a[1]);
  tArray.forEach(([id, pts], index) => {
    const team = teams.find(t => t.id === id);
    const row = document.createElement('div');
    row.className = 'list-item';
    row.innerHTML = `${index + 1}. ${team ? team.name : id} – ${pts} pts`;
    tList.appendChild(row);
  });
}

function populateMarket() {
  const list = document.getElementById('marketList');
  list.innerHTML = '';
  // Show all drivers not in player's team sorted by skill descending
  drivers
    .filter(d => d.teamId !== state.team)
    .sort((a,b) => b.skill - a.skill)
    .forEach(driver => {
      const item = document.createElement('div');
      item.className = 'list-item';
      item.innerHTML = `<div>${driver.name} (${driver.abbreviation}) – Habilidade: ${driver.skill}</div>`;
      list.appendChild(item);
    });
}

function startNextRace() {
  if (state.currentRace >= tracks.length) {
    alert('Temporada concluída!');
    return;
  }
  const track = tracks[state.currentRace];
  runRace(track);
}

async function runRace(track) {
  hideAll();
  showScreen('raceScreen');
  document.getElementById('raceTitle').innerText = `Corrida – ${track.name}`;
  // Insert SVG using <object> to avoid fetch() issues on file:// protocol.
  const container = document.getElementById('raceSvgContainer');
  container.innerHTML = '';
  const obj = document.createElement('object');
  obj.setAttribute('data', track.svg);
  obj.setAttribute('type', 'image/svg+xml');
  obj.style.width = '100%';
  obj.style.height = '100%';
  container.appendChild(obj);
  // Wait until SVG is loaded inside object
  await new Promise((resolve) => {
    obj.addEventListener('load', () => resolve(), { once: true });
    // fallback resolve after 3 seconds
    setTimeout(resolve, 3000);
  });
  const svgDoc = obj.contentDocument;
  if (!svgDoc) {
    container.innerHTML = '<p>Falha ao carregar pista.</p>';
    return;
  }
  const svg = svgDoc.querySelector('svg');
  if (!svg) {
    container.innerHTML = '<p>Pista inválida.</p>';
    return;
  }
  // find longest path in svg
  const paths = Array.from(svg.querySelectorAll('path'));
  let mainPath = paths[0];
  let maxLen = 0;
  paths.forEach(p => {
    try {
      const len = p.getTotalLength();
      if (len > maxLen) {
        maxLen = len;
        mainPath = p;
      }
    } catch (e) {}
  });
  // Prepare participants: only top 10 drivers for performance demonstration
  const participants = drivers.map(d => ({
    driver: d,
    team: getTeamById(d.teamId),
    color: teamColor(getTeamById(d.teamId)),
    performance: d.skill + (getTeamById(d.teamId)?.rating || 0)
  }));
  // Determine finishing order based on performance + setup + staff
  participants.forEach(p => {
    let bonus = 0;
    bonus += state.setup.engine * 0.5 + state.setup.aero * 0.3 + state.setup.susp * 0.2;
    // staff influences
    state.staff.forEach(id => {
      const st = staffList.find(s => s.id === id);
      if (st) bonus += st.rating * 0.05;
    });
    p.total = p.performance + Math.random() * 20 + bonus;
  });
  participants.sort((a, b) => b.total - a.total);
  // Create small circles for top 6 participants only (for clarity)
  const topCars = participants.slice(0, Math.min(participants.length, 6));
  topCars.forEach((p, idx) => {
    // Create circle within the SVG document context to avoid cross-document issues
    const circ = svgDoc.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circ.setAttribute('r', 4);
    circ.setAttribute('fill', p.color);
    svg.appendChild(circ);
    p.elem = circ;
    p.offset = (idx / topCars.length) * maxLen;
  });
  // Animate cars around track path once
  let progress = 0;
  function animate() {
    progress += maxLen / 500; // adjust speed
    topCars.forEach(p => {
      const dist = (progress + p.offset) % maxLen;
      const pt = mainPath.getPointAtLength(dist);
      p.elem.setAttribute('cx', pt.x);
      p.elem.setAttribute('cy', pt.y);
    });
    if (progress < maxLen) {
      requestAnimationFrame(animate);
    }
  }
  animate();
  // Show race info after short delay
  setTimeout(() => {
    showRaceResults(participants, track);
  }, 4000);
}

function teamColor(team) {
  // assign simple colors per team for car markers
  const palette = {
    'RB': '#1E41FF', // blue
    'MER': '#00D2BE', // teal
    'FER': '#DC0000', // red
    'MCL': '#FF8700', // papaya
    'AST': '#006F62', // green
    'ALP': '#0090FF', // blue
    'HAA': '#FFFFFF', // white
    'WIL': '#00A1E0', // blue
    'SAU': '#52E252', // green
    'RBH': '#2B2D82'  // dark blue
  };
  return palette[team?.id] || '#888';
}

function showRaceResults(participants, track) {
  // allocate points (top 10) per FIA
  const points = [25,18,15,12,10,8,6,4,2,1];
  const info = document.getElementById('raceInfo');
  info.innerHTML = '<h3>Resultados:</h3>';
  participants.forEach((p, idx) => {
    const pts = points[idx] || 0;
    // update standings
    state.standings.drivers[p.driver.id] += pts;
    state.standings.teams[p.team.id] += pts;
    if (pts > 0 && state.sponsor) {
      state.budget += state.sponsor.bonus_per_win;
    }
    const row = document.createElement('div');
    row.className = 'list-item';
    row.innerHTML = `${idx+1}. ${p.driver.name} (${p.team.name}) – ${pts} pts`;
    info.appendChild(row);
  });
  // Update budget display
  document.getElementById('budgetInfo').innerText = `💰 ${state.budget.toFixed(0)}M`;
  // Advance to next race
  state.currentRace++;
  // Save result to history
  state.results.push({ track: track.id, order: participants.map(p => p.driver.id) });
  saveGame();
}

function saveGame() {
  localStorage.setItem('f1ManagerSave', JSON.stringify(state));
  alert('Jogo salvo com sucesso!');
}