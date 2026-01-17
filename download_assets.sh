#!/bin/bash
base_url='https://raw.githubusercontent.com/jonatanoficial-bit/f1-menager-2025-Vale-Edition/main/assets'
ua='Mozilla/5.0'

# cars
cars=(alpine.png aston_martin.png astonmartin.png ferrari.png haas.png mclaren.png mercedes.png rb.png red_bull.png redbull.png sauber.png williams.png)
mkdir -p assets/cars
for f in "${cars[@]}"; do
  curl -L -H "User-Agent: $ua" -o "assets/cars/$f" "$base_url/cars/$f" || echo "Failed $f"
done

# faces
faces=(ALB.png ALO.png ANT.png BEA.png BOR.png DOO.png GAS.png HAD.png HAM.png HUL.png LAW.png LEC.png MAG.png NOR.png OCO.png PER.png PIA.png RUS.png SAI.png SAR.png STR.png TSU.png VER.png)
mkdir -p assets/faces
for f in "${faces[@]}"; do
  curl -L -H "User-Agent: $ua" -o "assets/faces/$f" "$base_url/faces/$f" || echo "Failed $f"
done

# flags (select only used countries for drivers to minimize downloads)
flags=(nl es br gb fr de au th jp mx it ca sa at)
mkdir -p assets/flags
for f in "${flags[@]}"; do
  curl -L -H "User-Agent: $ua" -o "assets/flags/$f.png" "$base_url/flags/$f.png" || echo "Failed flag $f"
done

# logos
logos=(alpine.png aston_martin.png ferrari.png haas.png mclaren.png mercedes.png rb.png red_bull.png sauber.png williams.png)
mkdir -p assets/logos
for f in "${logos[@]}"; do
  curl -L -H "User-Agent: $ua" -o "assets/logos/$f" "$base_url/logos/$f" || echo "Failed logo $f"
done

# managers
managers=(manager_ethnic_01.png manager_ethnic_02.png manager_ethnic_03.png manager_ethnic_04.png manager_ethnic_05.png manager_ethnic_06.png)
mkdir -p assets/managers
for f in "${managers[@]}"; do
  curl -L -H "User-Agent: $ua" -o "assets/managers/$f" "$base_url/managers/$f" || echo "Failed manager $f"
done

# managers_real (team principals)
managers_real=(alunni.png horner.png komatsu.png krack.png mekies.png stella.png vasseur.png vowles.png wolff.png)
mkdir -p assets/managers_real
for f in "${managers_real[@]}"; do
  curl -L -H "User-Agent: $ua" -o "assets/managers_real/$f" "$base_url/managers_real/$f" || echo "Failed principal $f"
done

# teams logos (teams folder) (similar to logos). We'll download same names
teams=(alpine.png aston_martin.png ferrari.png haas.png mclaren.png mercedes.png rb.png redbull.png sauber.png williams.png)
mkdir -p assets/teams
for f in "${teams[@]}"; do
  curl -L -H "User-Agent: $ua" -o "assets/teams/$f" "$base_url/teams/$f" || echo "Failed team $f"
done

# backgrounds (ui)
uis=(capa_bg.png funcionarios_bg.png lobby_bg.png mercado_bg.png oficina_bg.png patrocinio_bg.png podio_bg.png)
mkdir -p assets/ui
for f in "${uis[@]}"; do
  curl -L -H "User-Agent: $ua" -o "assets/ui/$f" "$base_url/ui/$f" || echo "Failed ui $f"
done

# tracks (download all listed SVGs; duplicates exist but we include once)
tracks=(\
  abu_dhabi.svg abudhabi.svg arabia_saudita.svg australia.svg austria.svg\
  azerbaijan.svg bahrain.svg bahrein.svg belgica.svg belgium.svg\
  brazil.svg britain.svg canada.svg catar.svg china.svg espanha.svg\
  estados_unidos.svg holanda.svg hungary.svg hungria.svg imola.svg\
  inglaterra.svg italia_monza.svg italy.svg japan.svg japao.svg\
  las_vegas.svg lasvegas.svg mexico.svg miami.svg monaco.svg\
  netherlands.svg qatar.svg sao_paulo.svg saudiarabia.svg\
  singapore.svg singapura.svg spain.svg usa.svg\
)
mkdir -p assets/tracks
for f in "${tracks[@]}"; do
  curl -L -H "User-Agent: $ua" -o "assets/tracks/$f" "$base_url/tracks/$f" || echo "Failed track $f"
done
