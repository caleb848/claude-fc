# Audio Assets — ElevenLabs Generation Guide

Replace each placeholder `.mp3` with a generated clip from [ElevenLabs](https://elevenlabs.io).

## Voice Settings

- **Voice**: Pick any British male voice (e.g. "Daniel", "George", or a custom voice)
- **Style**: Dramatic sports commentator — poetic, building to crescendo, evocative of Peter Drury's style
- **Do NOT clone** Peter Drury's actual voice. Use a generic British male sports commentator voice.

## Prompts (paste directly into ElevenLabs)

### `kickoff.mp3`
> "We are underway. London, ready. Caleb, ready. Let's see what this session brings."

### `dribble.mp3`
> "He's on the ball. Caleb, number ten, driving forward with intent."

### `working.mp3`
> Generate a 3-second crowd murmur / ambient stadium atmosphere loop. Use ElevenLabs Sound Effects or find a royalty-free stadium ambience clip.

### `var.mp3`
> "And we wait. The referee wants to take another look at this one. VAR is checking."

### `miss.mp3`
> "Oh, he'll regret that. A glorious chance — and the build, the build is broken."

### `assist.mp3`
> "Lovely work! The subagent plays it through, and the team benefits."

### `goal-1.mp3`
> "OH HE'S DONE IT! Caleb! Caleb finishes it! And the codebase has no answer — none whatsoever!"

### `goal-2.mp3`
> "A goal of pure inevitability. Caleb. Number ten. You wondered if it would come, and here it is."

### `goal-3.mp3`
> "GOOOOAAAAL! The terminal erupts! Tests are green! Caleb has done it again!"

### `goal-4.mp3`
> "Magnificent! The code compiles, the tests pass, and Caleb wheels away in celebration! What a moment!"

### `goal-5.mp3`
> "Remember the name! Caleb, number ten, with a finish that would grace any highlight reel! The codebase is in ruins!"

## Tips

- Keep clips between 3-6 seconds (except `working.mp3` which should be ~3s and loopable)
- Export as MP3, 128kbps is fine
- The overlay gracefully handles empty/missing mp3 files — no errors if clips aren't generated yet
