# Claude FC ⚽

> Turn Claude Code into a live football match. A browser overlay shows an animated player (CALEB #10, red-and-white kit) reacting in real time to Claude Code lifecycle events — with Peter Drury-style commentary.

![Claude FC Demo](screenshot-placeholder.png)

## Quickstart

```bash
git clone <your-repo-url> claude-fc
cd claude-fc
npm install
npm start
```

Open [http://localhost:7654](http://localhost:7654) — you'll see the pitch, player, and CALEB #10 jersey inset.

## Connecting to Claude Code

Copy or symlink the `.claude/` directory into your project:

```bash
# Option 1: Copy
cp -r claude-fc/.claude/ /path/to/your-project/.claude/

# Option 2: Symlink
ln -s /path/to/claude-fc/.claude /path/to/your-project/.claude
```

Make sure the bridge server is running (`npm start` in the claude-fc directory), then use Claude Code in your project as normal. Events fire automatically.

## How It Works

```
Claude Code ──hooks──► send-event.sh ──HTTP POST──► Node bridge server
                                                         │
                                                         ▼ WebSocket
                                                   Browser overlay
```

### Hook Events

| Hook Event | Overlay Type | What Happens |
|---|---|---|
| `SessionStart` | `kickoff` | Whistle, "KICK OFF" banner, score resets |
| `PreToolUse` (Bash) | `dribble` | Player dribbles the ball |
| `PreToolUse` (Edit/Write) | `working` | Player jogs, crowd murmur |
| `Notification` | `var` | VAR check banner, yellow card icon |
| `Stop` | `goal` | Shot → net → "GOAL!" banner → score++ |
| `SubagentStop` | `assist` | Quick celebration, no score change |

## Test Mode

Press these keys in the browser to preview animations without Claude Code:

| Key | Event |
|---|---|
| `1` | Kickoff |
| `2` | Dribble |
| `3` | Working |
| `4` | Goal |
| `5` | Miss |
| `6` | VAR Check |
| `7` | Assist |

You can also fire events via curl:

```bash
curl -X POST localhost:7654/event \
  -H 'Content-Type: application/json' \
  -d '{"type":"goal"}'
```

## Audio

Audio clips are placeholders. See [`public/sounds/README.md`](public/sounds/README.md) for ElevenLabs generation prompts — British male sports commentator style, inspired by Peter Drury's poetic delivery. The overlay works silently until you generate the clips.

## Customization

### Change the player name
In `public/index.html`, find the jersey card SVG and update `CALEB` and `10`:

```html
<text ...>CALEB</text>
<text ...>10</text>
```

Also update the front jersey number in the player SVG.

### Change kit colors
The red is `#A32D2D` (jersey body, socks) and white (sleeves, collar, shorts). Search and replace in the player SVG group.

### Change commentary
Edit the prompts in `public/sounds/README.md` with your name and style preferences.

## Why I Built This

I wanted to show what Claude Code hooks can do — not with another dashboard, but with something fun. This overlay runs alongside your terminal and turns every edit, every bash command, every completed task into a football moment. It's a conversation starter for LinkedIn and a genuinely enjoyable way to watch Claude Code work.

## License

MIT
