# Design notes — RussAsia Travels (Malaysia tours)

Skill applied: `frontend-design` (installed globally at
`C:\Users\Dra1sen\.config\opencode\skills\frontend-design`).

## Subject
Russian travellers, 7-day Malaysia trip, one job: start a WhatsApp conversation.
Price from 150 000 ₽, Malaysia only, RussAsia Travels brand, Dr Anthony contacts.

## v1 critique (per skill calibration list)
v1 hit the generic-default cluster: warm cream background, gradient washes,
tracked-out ALL-CAPS eyebrows over every heading, one accent-coloured word in
the headline, identical rounded cards everywhere, fade-and-slide-up reveals on
every section, animated counters, a marquee, meta strings joined with middle
dots, arrows appended to buttons. Pleasant, but templated.

## v2 plan (revised before building)
- Concept: a traveller's route notebook. Photography-led, flat colour, one
  memorable element (the route path), everything else quiet.
- Palette (named from the subject): Jungle #0B3D3A, Lagoon #147D6F,
  Turmeric #F2A007, Hibiscus #D94F30, Sea-mist #E8F1ED (local tints only),
  white #FFFFFF as the main ground (not warm cream).
- Type: Onest for display + body (tight tracking on headlines, sentence case,
  no all-caps labels); Caveat only for handwritten traveller annotations.
- Layout: hero = flat jungle panel left + full-bleed photo right, price as a
  rotated "stamp"; why-us = divided rows, not cards; places = alternating
  editorial rows; tour price = flat jungle block with oversized price type;
  numbers only where content is a true sequence (route days, booking steps).
- Motion: one load moment in the hero; all other motion answers a click
  (route tabs with a plane moving along the dashed path, FAQ, type pills).
  No scroll reveals, counters or marquee.
- Copy: sentence case, plain verbs, CTAs say what happens
  ("Написать в WhatsApp"), no appended arrows, no filler.

## Motion pass (after first browser check)
- Found by screenshot + geometry: hero was 1653px tall in an 886px viewport
  (portrait photo stretched the grid row), pushing CTAs below the fold and
  leaving the panel's top third empty. Fixed to `calc(100svh - 68px)` with the
  photograph absolutely positioned inside its cell.
- Added, at the client's request: more ambient motion without clutter —
  drifting leaves in the hero panel and across the page, gentle hero parallax.
- Signature request: a koala climbs a fixed tree at the right edge in step
  with scrolling (top = lerp by scroll progress, limbs swing with distance
  scrolled, bubble fades once scrolling starts, canopy reached at page end).
  Hidden under 620px. Note: koalas do not live in Malaysia — keep as a playful
  mascot, or swap for a proboscis monkey / hornbill if the client prefers a
  local animal.

## Future passes
- Try a real domain/logo when the client supplies one.
- Replace Wikimedia photos with the agency's own photography if provided.
- Keep the route path as the single bold element; resist adding card grids.
