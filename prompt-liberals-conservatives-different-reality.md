## PROMPT 

/plan [/grill-me](slashCommand;grill-me) 

Design a comprehensive blueprint and technical structure for an interactive educational website based on the YouTube video https://www.youtube.com/watch?v=3TwN3P0QDhQ named "Why Liberals and Conservatives See a Different Reality". Include a summary of the video and 30 multiple choice quiz questions divided into 3 separate quizes. 

To maintain interest:
- use an engaging tone
- use relevent visuals

Deliverables: A blueprint (BLUEPRINT.md) and a working static-exported Next.js 16 + TypeScript 5.1.0 or newer + Tailwind CSS 4.0 web app in the same repository.

Implement the following UI/UX and design specifications:

1. Color Palette:
- Primary Theme: Warm Cream Parchment (#FAF5EB) with Warm Golden Ochre (#E9CD92) accents.
- Derived Palette: Use a very pale tint of the main color for the background, muted medium-light tones for inner cards, a paired complementary/analogous muted secondary tone for card variations, a soft off-white tint for nested callouts, and a high-contrast dark shade of the main color for interactive accents.
- Default fallback (if no color is specified): Background #FAF5EB, accents #E9CD92, inner cards #C7DCD7 (muted sage-teal), nested callouts #FBF8F1 (off-white ivory), and interactive accents #1A6B66 (deep pine teal) or #222222 (charcoal).

2. Visual & UI Style:
- Aesthetic: Flat vector style with no drop shadows.
- Typography: Modern geometric sans-serif (e.g., Poppins or Plus Jakarta Sans) featuring circular bowls, even stroke weights, bold headlines, and tracked-out uppercase micro-labels.
- Components: Modular containers with two diagonally opposite rounded corners and two sharp 90-degree corners, 1px hairline borders, nested callout boxes, progress sliders, and capsule-shaped pill tabs.

3. Interactive Structure:
- Sectional Interactivity: Each content section must include at least two interactive elements (e.g., click-to-reveal buttons, tabs, or flipcards), interactive tables or adjustable elements, and progress bars.
- Assessment Module: Three separate concluding quizes featuring 10 multiple-choice questions each. Each question must provide four options (one correct, three distractors). Distractors must be sophisticated enough to be partially correct to prevent easy identification.
- Quiz UI: Questions should be presented horizontally, revealed sequentially via a "next" button, and include a real-time score indicator and specific feedback for every selected option.
- Prompt me for my approval on each quiz question before selecting it for inclusion. I want to pick the most relavent questions.

Output the response in English.