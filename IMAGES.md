# TD-02 Ishir Vantekar: image sheet

Written in the Manestream library's scene-brief format (`research/build-library/QUALITY-BAR.md`).
No stock photos and none of the original site's photos. Every slot is a labelled colour block
until you generate an image for it.

**Fictional driver, so no real likeness.** Ishir Vantekar is a sample brand. Don't generate a real
person's face, and don't use any real team or sponsor marks. Every prompt asks for an anonymous figure
(helmet on, turned away, or cropped). Kit colours: signal orange #ff5a1f, deep indigo #171a2b, cream.

**How to drop an image in:** save it as `images/<file>.jpg` using the file name below. The page
checks for it on load and swaps it in for the colour block, and the label disappears. Nothing
else needs editing. Export as JPG, quality around 80, at the size given.

**Free tools:** ImageFX (Google), Ideogram, Leonardo. Or your own Lane A pipeline:
`scripts/gen-images.py` in manestream-library (needs the Comfy Cloud key in `.env`).

Every prompt ends with: `photorealistic, anonymous person, face not visible, no text, no logos`.
Product shots (tees, hoodie, card) end with `studio product photo, no text, no logos` instead.

---

## Signature moment: the collage (colour comes in as you scroll)

```
Site and screen:   TD-02 collage
Sees and feels:    A scrapbook of a season: paddock, podium, travel, downtime. Candid, warm, a little grainy.
Only this brand:   Each photo starts grey and turns to colour in view, so the colour has to be worth waiting for.
Mechanic it feeds: Photos scroll at different speeds over a page that fades deep indigo to cream.
States needed:     One frame each. Grey is done in CSS.
Colour and light:  Natural light, strong colour (signal orange, indigo, sea blue) so the grey-to-colour change shows.
Headline sits:     No headline on the photos. Captions sit above each frame.
Phone crop:        Subject in the centre third; frames stack on phones.
Build placeholder: .ph gradient blocks at 4:5 (big ones 4:3), labelled.
```

| File | Ratio, size | Prompt |
|---|---|---|
| paddock-walk.jpg | 4:5, 1200 x 1500 | Racing driver in an orange and indigo race suit walking through a sunny paddock in Chennai, seen from behind, motion blur in background crowd |
| trophy-in-a-tux.jpg | 4:5, 1200 x 1500 | Man in a black tuxedo holding a silver trophy at a gala, cropped at the shoulders, warm stage light |
| podium-celebration.jpg | 4:3, 2000 x 1500 | Racing podium from below, champagne spray in sunlight, drivers in helmets and caps, confetti |
| beach-football.jpg | 4:5, 1200 x 1500 | Young man kicking a football on Morjim beach at golden hour, seen from behind, palms in the distance |
| helmet-in-cockpit.jpg | 4:5, 1200 x 1500 | Close-up of a signal-orange and indigo racing helmet inside an open-wheel car cockpit, visor down |
| smiling-with-a-dog.jpg | 4:5, 1200 x 1500 | Person crouching beside a Indian street dog in a Panaji lane, cropped below the face, autumn light |
| evening-portrait.jpg | 4:5, 1200 x 1500 | Man in a dark suit on a balcony at dusk, city lights behind, turned away from camera |
| camera-at-a-plane-window.jpg | 4:3, 2000 x 1500 | Hands holding a film camera up to a plane window, clouds and wing outside, soft daylight |
| trophy-lift.jpg | 4:5, 1200 x 1500 | Racing driver in helmet lifting a gold trophy over his head on a podium, blue sky |
| celebrating-a-win.jpg | 4:5, 1200 x 1500 | Racing driver in helmet standing on the car's nose with both arms up, crowd blurred behind |

## The rest

| File | Used at | Ratio, size | Prompt |
|---|---|---|---|
| helmet-portrait.jpg | Menu grid, footer | 3:4, 1200 x 1600 | Racing driver in a signal-orange and indigo helmet, visor down, three-quarter view, deep indigo studio background |
| paddock-portrait.jpg | Menu grid | 3:4, 1200 x 1600 | Racing driver in an orange suit leaning on a pit wall, head turned away, overcast light |
| car-in-the-rain.jpg | Menu grid | 3:4, 1200 x 1600 | Open-wheel race car on a wet track throwing spray, low angle, grey sky |
| helmet-cut-out.jpg | On/Off track, left | 3:4, 900 x 1200 | Signal-orange racing helmet on a plain cream background, soft shadow, side view |
| side-profile-cut-out.jpg | On/Off track, right | 3:4, 900 x 1200 | Back of a person's head and shoulder in a cap, plain cream background, studio light |
| lifting-the-helmet-full-width.jpg | Full-width band | 16:9, 2560 x 1440 | Racing driver lifting a helmet off in a dark garage, backlit, face hidden by the helmet, haze |
| hoodie-back-view.jpg | Store, main | 3:4, 1200 x 1600 | Black oversized hoodie, back view, on a hanger against a cream wall (product) |
| gold-collection-card.jpg | Store | 4:5, 1000 x 1250 | Folded marigold-yellow t-shirt on a black surface, overhead (product) |
| black-tee.jpg | Store | 4:5, 1000 x 1250 | Black t-shirt laid flat on cream paper, overhead (product) |
| white-tee.jpg | Store | 4:5, 1000 x 1250 | White t-shirt laid flat on orange paper, overhead (product) |
| social-card-1.jpg … social-card-7.jpg | Socials stack | 9:14, 900 x 1400 | Seven vertical phone-style shots: sim-racing setup with orange lights; race suit on a hanger; trackside at sunset; airport lounge; karting track; behind-the-scenes camera crew; celebration with team in caps (all anonymous) |

The head in the hero is not an image slot; it's a drawn shape.
