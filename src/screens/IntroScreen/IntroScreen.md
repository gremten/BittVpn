# IntroScreen

First screen for every document launch. Skip replaces it with Main; “Начать путешествие” opens the existing Locations root on its available tab. Root navigation and native back remain owned by App.

The local decorative canvas renderer is isolated in `public/intro/planet.html` from the approved prototype; its text and buttons are hidden while their geometry remains for globe fitting. Its iframe persists while the onboarding stack is open and is destroyed when leaving that stack. The accessible title and controls are React UI. Controls remain reachable if the renderer fails, and reduced-motion shows the final frame. A same-origin message synchronizes the copy with the renderer. The skip Button removes its horizontal padding and the label's own padding. The action uses the shared ghost AppTabBar and its normal safe-area clearance.

Assets are local. Keep the renderer and React copy, fitting geometry, timing and safe areas in sync when changing the prototype.

## Goals stage («Для чего тебе нужен ВПН?»)

The renderer keeps the existing planet and chip arrival animation. Goals use the ten labels in the onboarding catalog. Select one to four. At four, unselected goals are locked until a choice is removed. Content insets are 16 px and the bottom button uses 20 px.

Same-origin messages check both origin and sender. The iframe sends `bitt-intro-ready`, `bitt-intro-matching` and `bitt-intro-goals-submit`. The last two carry the selected goal labels. App sends `bitt-intro-goals-start`, `bitt-intro-insets` (top and bottom px), `bitt-intro-matching-ready` and `bitt-intro-goals-restore` (selected goal labels). Restore clears the matching timers and restores the goal screen without replay.

The React AppTabBar owns the fixed goal action. The renderer emits `bitt-intro-goals-action` with the label and enabled state, and accepts `bitt-intro-goals-match` from App. Chip widths use max-content and layout measurements ignore active transforms so WebView resizes cannot compress or overlap the rows.

The title crossfades at the original header position. Chips replay the reveal curve in reverse. Unselected chips fade in place; selected chips land in the first cells of the 4×4 matrix with a 25 ms stagger. The same points then move along a continuous adjacent-cell snake path. Local results finish at 1280 ms. Slower results get a second caption and the matching view yields by 2000 ms. Reduced motion skips the transition.

Source of truth for the stage (timeline, curves, values): `research/intro_animation_timeline.md` §0а and `prototypes/intro-animation/` in the `design` branch; `public/intro/planet.html` = that prototype with external fonts (`assets/`) and the renderer's own welcome text/buttons hidden. Keep both in sync.

The planet can be spun before «Начать путешествие». Dots exist all over the planet (land brighter, ocean darker), so nothing is turned back: at the press the renderer takes the current orientation, stops inertia/idle rotation and picks the site for the ten dots near the disc centre where there are more bright (land) dots. Performance notes: the reveal curve is not solved per dot per frame, the dot loop is skipped once the planet has faded, and on slow devices the canvas resolution is lowered during the stage (see `applyDpr` in `public/intro/planet.html`).

Matching cancellation uses Telegram BackButton in the Mini App. The intro renders its web back control only when App supplies it as a fallback.
