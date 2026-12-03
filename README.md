# Tower Invincible

Play at https://www.brent-clark.com/games/tower-invincible/ . A buildless canvas tower defence game: serve `dist/` through a static web server. Sound is intentionally omitted.

## Campaign progression
Ten planets, ten waves each, and 21 enemy types. Start with Gun and Grenade. Reach these milestones to unlock counter towers:

| Tower | Unlock | Purpose |
| --- | --- | --- |
| Gun | Start | Reliable single target |
| Grenade | Start | Short-range splash |
| Arrow Brigade | Planet 1, wave 3 | Fast fire against swarms |
| Mud | Planet 1, wave 4 | Slow Skitters |
| Laser | Planet 1, wave 5 | Long-range armour piercing |
| Flak | Planet 3, wave 5 | Prepare for the first UFOs |
| Flame | Planet 4, wave 9 | Fire-vulnerable Broodmothers and Spiderlings |
| Rocket | Planet 5, wave 7 | Explosive APC counter |
| Poison | Planet 6, wave 8 | Bypass Ward Wizard protection |
| Zapper | Planet 7, wave 8 | Chain attacks against air and ground groups |

Earlier-planet towers are available when entering later planets. Completing a planet preserves its tower unlocks for replays through the existing saved stars. Shortcuts and purchases enforce the same unlock rules. Locked tiles show the required planet and wave.

First encounters pause all simulation and show the enemy image, wave-scaled health, speed, bounty, base damage, vulnerabilities, resistances, behaviour and available counter towers. Continue resumes the prior pause state. Encounter history uses `planetCampaign.seenEnemies.v2`; existing users receive the new briefings once. Campaign stars retain `planetCampaign.v1` and are not reset.

## Building and combat
Each map has a limited set of useful build pads, capped at 16 on Planet 1 and 22 on later maps. Pads are at least 110 units apart, spread along the road, and excluded from paths, portals, core structures and blocked terrain. Clearing Planet 7 rubble can expose pads.

Selecting a weapon shows its damage per hit, interval between shots, range radius, target types and special effect. Hover a pad to preview actual range. Placed tower stats reflect upgrades. Laser has a 245-unit radius and fires 115-damage shots every 2.8 seconds. Grenade has a 105-unit range and 50-unit splash; Flame has an 85-unit range and forward cone. Rockets have a 225-unit range, 55-unit splash and 3.2-second interval. Other towers occupy different ranges and roles.

Fire deals 60% bonus damage to Skitters, Broodmothers and Spiderlings. Vehicles take 50% less fire damage. Hoverbikes, Rollerballs and Crimson Cruisers take 30% bonus electricity damage; Ward Wizards take 40% less electricity damage. Armour reductions still apply to direct hits except Laser; poison damage over time bypasses armour. The briefing describes these actual combat rules.

Start with $300, plus $25 for each subsequent planet. Basic Aliens and Skitters pay $6; Spiderlings pay $4. Other enemy bounties remain unchanged. Mk II upgrades require wave 4 and cost 175% of the base purchase price; Mk III requires wave 8 and costs 300%. Selling returns 70% of money spent. Bounties appear as brief floating dollar rewards after a kill.

The first wave starts after 20 seconds, and cleared waves allow 8 seconds of preparation. Space/Enter sends the next wave early once the current spawn queue is empty. Keys 1–9 and 0 select unlocked towers; P pauses. Click a placed tower to upgrade or sell; a completed build disarms placement. Three upgrade marks are visible under each tower.

Ground enemies follow illustrated roads; aircraft fly directly from their assigned entrance to the base. Planet 9 routes humanoids through the shorter top-right flank and vehicles, spiders and aircraft through the left entrance. APC passengers and Spiderlings inherit their parent’s route. Ground units pass under the Figure Eight bridge and Shifting Sands arches.

Broodmothers hatch four Spiderlings after 3 seconds and every 4 seconds for up to five broods (20 young per mother), with at most 12 live Spiderlings globally. Once there is room for another full brood, the mother resumes hatching. APCs deploy two Aliens after 6 seconds and another pair after 8 seconds, with at most six live passengers globally. Late waves contain at most two heavy enemies including the boss, with one heavy active at a time and a three-second gap after its defeat or escape.

Stars: three at full base health, two at 10–19, one at 1–9. Winning unlocks the next planet. Progress is browser-local; mid-mission state is not saved.

## Verification
`node verify.cjs` checks all ten routes and wave traversal with ample test defences, placement restrictions, unlock guards, upgrade gates and prices, pause preservation, ammunition, bounties, stars, offspring, turret aiming and failure.

`node budget-check.cjs` completes Planet 1 using actual starting funds, kill income, available towers and legal upgrade timing. This is a reproducible opening-economy check, not a substitute for player difficulty feedback.

## Enemy almanac and animation
The main menu’s Enemy almanac lists all 21 main enemies plus summoned Spiderlings, with category filters, search, artwork, base stats, resistances, vulnerabilities and counter towers. Health scaling and first planet/wave are labelled. Browsing does not unlock or mark enemies encountered. Cyclops previews animate, and its eight-frame walk during missions advances with travel distance, preserving pauses and slow timing. Twin Rivers has up to six additional inner-island pads at 80-unit minimum spacing; other pad limits remain unchanged.

Planet 3 easing: 15% fewer enemies, 18% lower enemy health, advanced share capped at 40%, 1.05-second light-unit spacing, and at most 2/3/4 aircraft in waves 6–7/8–9/10. Flak unlocks on wave 5, one wave before aircraft. `node planet3-budget-check.cjs` checks a legal mixed defence using actual starting funds and kill income.

Manual early calls (button, Space or Enter) after wave 1 pay $2 per second of skipped waiting, rounded up and capped at $40. Once the spawn queue finishes, an estimated remaining-travel window starts at up to 20 seconds and counts down to the eight-second preparation allowance. After enemies clear, the normal eight-second countdown determines the bonus. The wave button displays the current payout. Pauses freeze the window; automatic starts, first-wave starts, queued calls and duplicate input do not award cash.

Planets 5–10 replace approximately 20% of non-essential advanced enemies with basic Aliens. First-time enemy introductions and final bosses retain their scheduled slots; wave counts, health scaling, opening basic-only waves and earlier planets are unchanged.

Reset level in the mission header opens a paused confirmation. Confirming restarts the current planet with its original cash, full base health, empty defences and the initial preparation timer; cancelling restores the previous pause state. Saved stars are retained. Unlocked towers darken and cannot be selected when their price exceeds current funds, including via keyboard; their price remains visible and their tooltip shows the shortfall. They return to normal as soon as enough dollars are earned.

Planet 7’s entrance uses a hand-aligned horizontal segment from the portal to the first bend. Its navigation generation override prevents the previous upward scenery detour from returning.

Planet 8 tuning: replace 40% of non-essential advanced units with basic Aliens (other later planets use 20%), reduce enemy health by 15%, space light arrivals 1.05 seconds apart and leave 3.25 seconds after a heavy arrives. Wave counts, rewards, mandatory introductions, bosses and starting cash are preserved.

Planet 8 further easing supersedes its earlier settings: $650 starting cash; 20% fewer units; 70% of non-essential advanced selections replaced by basic Aliens; ground health scaled to 60% and aircraft to 50% of the original baseline. Light arrivals are 1.25 seconds apart, heavy lead-ins and post-heavy cooldown are five seconds. Optional heavies are capped at one per wave, with scheduled introductions retained; aircraft are capped at two per wave before wave 9 and three thereafter. Other planets are unchanged.


## Celestial Astrolabe and tower almanac
The campaign header opens the Artifact collection and Tower almanac alongside the Enemy almanac. Each planet's best three stars own three permanent pieces of the Celestial Astrolabe. Existing saved stars immediately restore the matching pieces; repeat or lower-scoring wins never duplicate them. Winning with all 30 stars triggers the awakening and campaign-complete screen. Older 30-star saves receive the ending once on opening the campaign. The ending acknowledgement uses `planetCampaign.astrolabeEnding.v1`; stars remain in `planetCampaign.v1`. Players can revisit the collection, replay the awakening and replay planets after completion. Motion respects reduced-motion preferences.

The Tower almanac includes all ten towers, their artwork for each Mk, live damage, firing interval, range, target groups, abilities, build and upgrade costs, and unlock planet/wave. Search and target filters do not unlock towers. Mud hits and slows ground and air enemies. Mk 2 costs the tower's base price and is available from wave 2; Mk 3 costs 175% of base and is available from wave 5. The campaign-completion goal is all 30 stars, rather than a single win on Planet 10.

Laser and Rocket firing intervals are now 1.8s and 2.1s at Mk 1, with the existing 12%/24% firing-speed upgrades at Mk 2/3. Rockets travel at 580 units/s. Tower previews and the almanac use these same live values.

Armoured Aliens, Broodmothers, Skitters and Spiderlings use six-pose walking/scuttling sheets with common frame bounds. Gait follows path distance; Rollerballs rotate sideways around their centre, and Leviathan tread drums rotate with travel. The Eclipse Sovereign has rotating energy segments and independently pulsing thrusters driven by simulation time. Pauses freeze every cycle and Mud naturally slows gait/rolling. Animated enemies also preview in the enemy almanac. The existing Cyclops walk sheet and stride remain unchanged.


## Audio
All audio starts muted on every page load. The speaker button on the campaign, mission and archive screens opens independent sound-effects and menu-music switches and volume sliders, with Test sound and Mute all controls. No AudioContext is created until explicit opt-in. Opening settings pauses a mission and closing restores its previous pause state.

`dist/audio.js` contains original layered procedural sound design for all ten weapons, five ammunition impacts, and each of the 21 main enemies plus summoned Spiderlings. Gun cracks, launcher reports, wet Mud, flame, arrows, electricity and energy sounds match the firing and impact hooks. Creature vocalisations, vehicle destruction and aircraft failures have separate profiles. Combat hooks play once per shot or lethal hit; escaped enemies do not trigger a death sound. The almanacs can audition each sound after effects are enabled. Voice limits, density attenuation and compression limit busy-wave overlap. Pausing, hiding the page and muting stop combat sounds.

An original quiet, slowly changing space-ambient progression runs only on the campaign menu when music is enabled. Entering a mission or archive stops it; returning resumes it only if opted in. Enabled preferences are not persisted, so a new visit always starts silent. There are no external audio recordings, downloads or licensing dependencies.

`node audio-check.cjs` verifies 37 distinct finite, non-silent cues with bounded peaks and faded edges, silent initialisation, independent buses, opt-in races, menu-only music, pause/visibility/mute behaviour, and all ten tower/22 enemy combat hooks.
