# Rali das doze palavras

**A 3D driving game in the browser. A 30 event rally career, 25 cars to buy and upgrade, 6 tracks from snow to a volcano, and an open world with traffic, weather and a day and night cycle.**

### [Play it here → samuelpedroso-dev.github.io/rali-doze-palavras](https://samuelpedroso-dev.github.io/rali-doze-palavras/)

![Service park on the frozen lake](docs/hub.jpg)

| | |
|---|---|
| ![Career](docs/carreira.jpg) | ![Drifting](docs/corrida.jpg) |
| ![Garage and shop](docs/garagem.jpg) | ![Nitro](docs/nitro.jpg) |

## The open world

![Baía da Garça at sunset](docs/mundo-ponte.jpg)

| | |
|---|---|
| ![Downtown in the rain](docs/mundo-chuva.jpg) | ![Avenida Beira Mar](docs/mundo-orla.jpg) |
| ![The countryside at dawn](docs/mundo-planalto.jpg) | ![The map](docs/mundo-mapa.jpg) |

A made up region of 6.4 by 6.4 km with 93 km of roads. The sea and the city of Porto Garça are to the south, a port and a cable stayed bridge cross the bay, a mountain range with an old switchback road rises behind it, and a plateau with farms, a reservoir, a small town and a racetrack sits on top.

* **Traffic.** Hatches, sedans, SUVs, pickups, vans, buses and trucks keep to their lanes, stop at the lights, give way and brake for you. There is more of it in town and less at dawn.
* **Day and night.** One hour goes by every minute. The sun rises over the sea and sets behind the hills, and windows, shops, street lamps and headlights come on at dusk.
* **Weather.** Clear, cloudy, rain, storm and fog. Roads get wet, puddles reflect the street lamps, grip drops, and everything dries slowly afterwards. Time and weather can also be set from the pause menu.
* **Things to do.** Eight street races, nine speed cameras, three drift zones and twelve places to find. Everything pays credits into the same career.
* **Map.** Press M, click any road and follow the blue line.

There are no model or texture files. The terrain, roads, buildings, vehicles and trees are all built by code when you enter.

## The career

Pick a free starter car and work through six seasons of five events. Stars open the next season and prize money buys the next car.

| Event | Goal |
|---|---|
| Race | Beat five rivals |
| Time trial | Beat three target times |
| Drift | Score points sideways in one lap |
| Duel | One rival, one chance |
| Elimination | The last car leaves every 20 seconds |

Every car has an index from 300 to 950 and every event asks for one. Engine, tires and nitro can be upgraded three times each. Progress is saved in the browser. Free race mode has any track, lap count and grid, with no prize.

## The driving

The car travels in one direction and points in another, and the gap between the two is the slide. The nose chases its slip angle like a spring, so it swings into a corner and swings back on the way out. The body sits on its own springs over the chassis, so it dives under braking, squats on power, leans in corners and lands from jumps.

* **Drift.** Handbrake while steering, or brake hard into a corner. Hold it on the throttle, end it with opposite lock.
* **Nitro.** Fills by drifting, jumping, passing close and drafting.
* **Pace notes.** The arrow shows the next corner, graded from 1, a hairpin, to 6, almost flat. It turns orange when you are too fast.
* **Skills.** Drifts, jumps, near misses and passes chain into a multiplier. A crash loses the chain.

## The tracks

![Track selection](docs/pistas.jpg)

| | |
|---|---|
| ![Mata Vermelha](docs/pista-mata.jpg) | ![Mar de Dunas](docs/pista-dunas.jpg) |
| ![Cânion do Eco](docs/pista-canion.jpg) | ![Costa do Farol](docs/pista-costa.jpg) |
| ![Caldeira](docs/pista-caldeira.jpg) | ![The twelve effects on](docs/depois.jpg) |

| Track | Surface | Lap | Inner routes |
|---|---|---|---|
| Lago Branco | Snow and ice | 2.4 km | None, this is where you learn each car |
| Mata Vermelha | Red mud | 3.9 km | Trilha do Igarapé, Trilha da Anta, Morro do Mirante, Estrada do Barranco |
| Mar de Dunas | Sand | 3.9 km | Vale Fundo, Crista da Duna, Caminho do Oásis, Rota das Caravanas |
| Cânion do Eco | Gravel | 4.0 km | Túnel do Eco, Leito do Rio, Garganta |
| Costa do Farol | Asphalt | 4.1 km | Desvio da Praia, Ruas da Vila, Estrada da Serra |
| Caldeira | Volcanic ash, at night | 4.3 km | Borda da Cratera, Tubo de Lava, Encosta Norte |

There are 17 inner routes. They are narrower and twistier than the main road, or run on a slower surface, so a shortcut pays off only if you drive it well. Rivals pick their own routes every lap. Mud, sand, gravel, river bed, asphalt, cobblestone and ash each have their own grip, drag, dust and sound, and crests can send the car into the air.

## The garage

![The 25 cars](docs/carros.jpg)

Each car has its own body, livery, wheels, engine note and driving model. Power, weight, driven wheels, engine position, wheelbase, tire era, turbo lag and downforce all feed the physics. A rear engine classic swings when you lift off, a front wheel drive kit car pushes wide under power and the electric one leaves the line like nothing else.

The cars are invented. Their numbers follow the real range of each rally era.

| Car | Year | Class | Engine | Drive | hp | kg | Lap |
|---|---|---|---|---|---|---|---|
| Pulga | 1965 | Classic | front | FWD | 92 | 650 | 1:13.37 |
| Bolha | 1963 | Classic | front | FWD | 80 | 790 | 1:16.97 |
| Andorinha | 1971 | Classic | rear | RWD | 172 | 700 | 1:05.35 |
| Lâmina | 1974 | Classic | mid | RWD | 280 | 890 | 1:02.13 |
| Caixote | 1977 | Classic | front | RWD | 250 | 1040 | 1:04.48 |
| Calango | 1972 | Raid | rear | RWD | 135 | 640 | 1:08.57 |
| Flecha | 1983 | Group B | mid | RWD | 325 | 960 | 1:00.48 |
| Nevasca | 1985 | Group B | front | AWD | 510 | 1090 | 0:58.98 |
| Marimbondo | 1985 | Group B | mid | AWD | 450 | 910 | 0:58.30 |
| Trovão | 1986 | Group B | mid | AWD | 500 | 890 | 0:56.47 |
| Cupim | 1986 | Group B | mid | AWD | 410 | 1000 | 0:56.03 |
| Cascavel | 1986 | Group B | mid | AWD | 450 | 1050 | 0:59.40 |
| Tamanduá | 1982 | Group B | mid | RWD | 300 | 910 | 1:02.70 |
| Caburé | 1984 | Group B | rear | RWD | 285 | 980 | 1:02.13 |
| Fortaleza | 1991 | Group A | front | AWD | 300 | 1120 | 1:02.07 |
| Aurora | 1994 | Group A | front | AWD | 320 | 1230 | 1:02.05 |
| Relâmpago | 1996 | Group A | front | AWD | 295 | 1230 | 1:02.23 |
| Albatroz | 1994 | Group A | front | AWD | 305 | 1200 | 0:59.97 |
| Grilo | 1997 | Group A | front | FWD | 285 | 960 | 1:00.28 |
| Vértice | 2003 | Modern | front | AWD | 320 | 1230 | 1:00.65 |
| Falcão | 2017 | Modern | front | AWD | 380 | 1190 | 0:55.12 |
| Íon | 2022 | Modern | front | AWD | 500 | 1260 | 0:54.18 |
| Broto | 2021 | Modern | front | FWD | 212 | 1080 | 1:04.28 |
| Quilowatt | 2023 | Modern | electric | AWD | 680 | 1400 | 0:54.22 |
| Mandacaru | 2024 | Raid | mid | AWD | 365 | 2010 | 1:06.28 |

Lap is a flying lap on Lago Branco by the autopilot, which is also how the game picks rivals of the same pace.

## Controls

| Key | Action |
|---|---|
| Arrows or WASD | Drive |
| Space | Handbrake |
| Shift | Nitro |
| V | Camera, far, close or hood |
| R | Back to the middle of the road |
| M | Map, in the open world |
| Enter | Start a street race when you stand on its marker |
| Esc | Pause, time and weather |
| C, held | See the road without effects |
| F | Show frame rate |

The interface is in Portuguese. There are touch controls on phones.

## The twelve effects

In a free race with effects on the gates, the first lap starts flat and each gate turns one of these on. The effects panel has a prompt for each.

1. **Procedural noise.** Tileable fbm turns the flat floor into snow, mud, sand or ash, and lets it settle on the cars.
2. **Normal map.** Ground grain, ruts and tire tread that sinks into the ground.
3. **Roughness map.** Ice, glass, paint, snow and rubber each answer the light in their own way.
4. **Ambient occlusion.** Screen space, plus soft contact shadows under each car.
5. **HDRI sky.** A floating point sky for each track that lights the scene, the fog and the reflections.
6. **Soft shadows.** A 2048 shadow map that follows the car without shimmering.
7. **Planar reflection.** Ice, lakes and puddles render the scene from a mirrored camera.
8. **Subsurface scattering.** Light wraps around the snow and glows on the crests.
9. **Particles.** Driven wheels throw snow, mud, sand or ash, and embers or flurries drift around the camera.
10. **Volumetric light.** Headlight beams and sun shafts.
11. **Motion blur.** Per pixel, rebuilt from depth, with the cars masked so they stay sharp.
12. **Color grade.** Filmic curve, violet shadows, amber highlights, bloom, vignette and grain.

## How it is made

* **Code only.** Track, terrain, trees, cars, sky and engine sound are generated in the browser. There are no 3D models, textures or audio files. The event photos were taken inside the game.
* **Cars.** `carros.js` holds the catalog and the builder. A car is one entry of numbers, turned into a lofted body, cabin, glass, arches, lights, wings and wheels.
* **Tracks.** `pistas.js` holds the six tracks. Each one is a list of points plus its relief, sky, surface colors, plants and inner routes.
* **Game.** `index.html` holds the terrain builder, shaders, physics and interface, on top of three.js 0.170.
* **Performance.** Resolution adapts to the graphics card while it runs, and an edge filter cleans up the result.

## Run locally

No build step.

```bash
python3 -m http.server 8000
```

## Credits

The idea of twelve words comes from a [reel by @rafaaxboss](https://www.instagram.com/p/DheOOZVocSv/). Track, cars, code and prompts are original. three.js is MIT licensed, see [vendor/LICENSE-three.txt](vendor/LICENSE-three.txt).

By [Samuel Pedroso](https://github.com/Samuelpedroso-dev).
