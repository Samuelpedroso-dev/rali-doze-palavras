# Rali das doze palavras

**A snow rally that starts flat and becomes a film.** Twelve gates on the track, and each one switches on a rendering technique.

### [Play it here → samuelpedroso-dev.github.io/rali-doze-palavras](https://samuelpedroso-dev.github.io/rali-doze-palavras/)

![Headlights cutting through the snow](docs/capa.jpg)

| Before | After |
|---|---|
| ![Flat shading, no light and no texture](docs/antes.jpg) | ![The same road with the twelve effects on](docs/depois.jpg) |
| ![The frozen lake reflects the car](docs/lago.jpg) | ![Long shadows across the road](docs/sombras.jpg) |

## The race

Two laps against three rivals. On the first lap the world changes at every gate, spreading out from the car. On the second lap you drive the finished picture. The interface is in Portuguese.

* **Correr** starts the race.
* **Assistir** plays it as a short film, with one camera angle for each effect.
* **Efeitos e prompts** lets you switch any effect on or off and copy a prompt that describes it.

| Key | Action |
|---|---|
| Arrows or WASD | Drive |
| Space | Handbrake |
| C, held | See the road without effects |
| E | Open the effects panel |
| F | Show frame rate |

There are touch controls on phones.

## The twelve

1. **Procedural noise.** Tileable fbm turns the flat floor into snow and lets it settle on the cars and trees.
2. **Normal map.** Snow grain, ruts and tire tread that sinks into the ground.
3. **Roughness map.** Ice, glass, paint, snow and rubber each answer the light in their own way.
4. **Ambient occlusion.** Screen space, plus soft contact shadows under each car.
5. **HDRI sky.** A floating point sunset that lights the scene, the fog and the reflections.
6. **Soft shadows.** A 2048 shadow map that follows the car without shimmering.
7. **Planar reflection.** The frozen lake renders the scene from a mirrored camera.
8. **Subsurface scattering.** Light wraps around the snow and glows on the crests.
9. **Particles.** Every rear wheel throws snow, and flurries drift around the camera.
10. **Volumetric light.** Headlight beams and sun shafts.
11. **Motion blur.** Per pixel, rebuilt from depth, with the cars masked so they stay sharp.
12. **Color grade.** Filmic curve, violet shadows, amber highlights, bloom, vignette and grain.

## How it is made

* **Code only.** Track, terrain, trees, cars, sky and engine sound are generated in the browser. There are no models, textures or audio files.
* **One file.** Everything lives in `index.html`, on top of three.js 0.170.
* **Performance.** Resolution adapts to the graphics card while it runs, and an edge filter cleans up the result.

## Run locally

No build step.

```bash
python3 -m http.server 8000
```

## Credits

The idea of twelve words comes from a [reel by @rafaaxboss](https://www.instagram.com/p/DheOOZVocSv/). Track, cars, code and prompts are original. three.js is MIT licensed, see [vendor/LICENSE-three.txt](vendor/LICENSE-three.txt).

By [Samuel Pedroso](https://github.com/Samuelpedroso-dev).
