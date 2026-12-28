# Rali das doze palavras

**A rally with 25 cars and 6 tracks that turn into a film while you drive.**

### [Play it here → samuelpedroso-dev.github.io/rali-doze-palavras](https://samuelpedroso-dev.github.io/rali-doze-palavras/)

![Service park on the frozen lake](docs/hub.jpg)

| | |
|---|---|
| ![Garage](docs/garagem.jpg) | ![Racing](docs/corrida.jpg) |
| ![Before, flat shading](docs/antes.jpg) | ![After, the twelve effects on](docs/depois.jpg) |

## The tracks

![Track selection](docs/pistas.jpg)

| | |
|---|---|
| ![Mata Vermelha](docs/pista-mata.jpg) | ![Mar de Dunas](docs/pista-dunas.jpg) |
| ![Cânion do Eco](docs/pista-canion.jpg) | ![Costa do Farol](docs/pista-costa.jpg) |
| ![Caldeira](docs/pista-caldeira.jpg) | ![Lago Branco](docs/corrida.jpg) |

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
| Pulga | 1965 | Classic | front | FWD | 92 | 650 | 1:23.92 |
| Bolha | 1963 | Classic | front | FWD | 80 | 790 | 1:27.78 |
| Andorinha | 1971 | Classic | rear | RWD | 172 | 700 | 1:16.10 |
| Lâmina | 1974 | Classic | mid | RWD | 280 | 890 | 1:12.43 |
| Caixote | 1977 | Classic | front | RWD | 250 | 1040 | 1:15.32 |
| Calango | 1972 | Raid | rear | RWD | 135 | 640 | 1:19.45 |
| Flecha | 1983 | Group B | mid | RWD | 325 | 960 | 1:10.72 |
| Nevasca | 1985 | Group B | front | AWD | 510 | 1090 | 1:09.17 |
| Marimbondo | 1985 | Group B | mid | AWD | 450 | 910 | 1:08.12 |
| Trovão | 1986 | Group B | mid | AWD | 500 | 890 | 1:05.82 |
| Cupim | 1986 | Group B | mid | AWD | 410 | 1000 | 1:05.67 |
| Cascavel | 1986 | Group B | mid | AWD | 450 | 1050 | 1:09.55 |
| Tamanduá | 1982 | Group B | mid | RWD | 300 | 910 | 1:13.28 |
| Caburé | 1984 | Group B | rear | RWD | 285 | 980 | 1:12.50 |
| Fortaleza | 1991 | Group A | front | AWD | 300 | 1120 | 1:12.60 |
| Aurora | 1994 | Group A | front | AWD | 320 | 1230 | 1:12.72 |
| Relâmpago | 1996 | Group A | front | AWD | 295 | 1230 | 1:12.70 |
| Albatroz | 1994 | Group A | front | AWD | 305 | 1200 | 1:10.30 |
| Grilo | 1997 | Group A | front | FWD | 285 | 960 | 1:10.32 |
| Vértice | 2003 | Modern | front | AWD | 320 | 1230 | 1:11.03 |
| Falcão | 2017 | Modern | front | AWD | 380 | 1190 | 1:04.75 |
| Íon | 2022 | Modern | front | AWD | 500 | 1260 | 1:03.75 |
| Broto | 2021 | Modern | front | FWD | 212 | 1080 | 1:14.40 |
| Quilowatt | 2023 | Modern | electric | AWD | 680 | 1400 | 1:03.98 |
| Mandacaru | 2024 | Raid | mid | AWD | 365 | 2010 | 1:17.18 |

Lap is a flying lap on Lago Branco by the autopilot, which is also how the game picks rivals of the same pace.

## The race

Choose track, laps, rivals, difficulty and grid in the service park. On the first lap the world changes at every gate, spreading out from the car. From the second lap on you drive the finished picture. The interface is in Portuguese.

| Key | Action |
|---|---|
| Arrows or WASD | Drive |
| Space | Handbrake |
| C, held | See the road without effects |
| E | Effects panel, with a prompt for each effect |
| F | Show frame rate |
| Esc | Back to the service park |

There are touch controls on phones.

## The twelve effects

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

* **Code only.** Track, terrain, trees, cars, sky and engine sound are generated in the browser. There are no models, textures or audio files.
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
