# IntroScreen

First screen for every document launch. Skip replaces it with Main; “Начать путешествие” opens the existing Locations root on its available tab. Root navigation and native back remain owned by App.

The local decorative canvas renderer is isolated in `public/intro/planet.html` from the approved prototype; its text and buttons are hidden while their geometry remains for globe fitting. Its iframe persists while the onboarding stack is open and is destroyed when leaving that stack. The accessible title and controls are React UI. Controls remain reachable if the renderer fails, and reduced-motion shows the final frame. A same-origin message synchronizes the copy with the renderer. The skip Button removes its horizontal padding and the label's own padding. The action uses the shared ghost AppTabBar and its normal safe-area clearance.

Assets are local. Keep the renderer and React copy, fitting geometry, timing and safe areas in sync when changing the prototype.

## Goals stage («Для чего тебе нужен ВПН?»)

The renderer keeps the existing planet and chip arrival animation. Goals use the ten labels in the onboarding catalog. Select one to four. At four, unselected goals are locked until a choice is removed. Content insets are 16 px and the bottom button uses 20 px.

Same-origin messages check both origin and sender. The iframe sends `bitt-intro-ready`, `bitt-intro-matching` and `bitt-intro-goals-submit`. The last two carry the selected goal labels. App sends `bitt-intro-goals-start`, `bitt-intro-insets` (top and bottom px), `bitt-intro-matching-ready` and `bitt-intro-goals-restore` (selected goal labels). Restore clears the matching timers and restores the goal screen without replay.

The React AppTabBar owns the fixed goal action. The renderer emits `bitt-intro-goals-action` with the label and enabled state, and accepts `bitt-intro-goals-match` from App. Chip widths use max-content and layout measurements ignore active transforms so WebView resizes cannot compress or overlap the rows.

The title crossfades at its original position. Matching animates transform and opacity with Web Animations, with geometry measured once. Selected labels fade before the pills move. The selected pill reaches 50% corner radii before being replaced by the dot, so the endpoint is an exact circle even under unequal horizontal and vertical scaling. Unselected chips shrink and fade in place while the selected chips settle in the first row. The 4×4 background then fades in over 205 ms. The snake starts once the background is visible and moves for at least 535 ms before a ready result can replace the loader. Results ready before the sequence ends wait for that minimum; without motion the ready result can open immediately. Telegram Back cancels animations and restores the previous selection.

Once both the result and the two-second minimum are ready, the loader pauses the snake and moves its dots outward while compressing them vertically and fading the layer over 300 ms. Recommendations mount after this exit.

Source of truth for the stage (timeline, curves, values): `research/intro_animation_timeline.md` §0а and `prototypes/intro-animation/` in the `design` branch; `public/intro/planet.html` = that prototype with external fonts (`assets/`) and the renderer's own welcome text/buttons hidden. Keep both in sync.

The planet can be spun before «Начать путешествие». Dots exist all over the planet (land brighter, ocean darker), so nothing is turned back: at the press the renderer takes the current orientation, stops inertia/idle rotation and picks the site for the ten dots near the disc centre where there are more bright (land) dots. Performance notes: the reveal curve is not solved per dot per frame, the dot loop is skipped once the planet has faded, and on slow devices the canvas resolution is lowered during the stage (see `applyDpr` in `public/intro/planet.html`).

Matching cancellation uses Telegram BackButton in the Mini App. The intro renders its web back control only when App supplies it as a fallback.

The Skip button appears with the main welcome action at 2350 ms, and is unreachable before then. The disabled goal action uses bittos mapped tokens bg/action/disabled (solid #0E1116) and text/action/disabled (#919293), as specified for the goal action.

The goal heading, subtitle and fixed action start together and use the same 300 ms curve. Matching waits at least 2 seconds and for results; reduced motion waits for results without artificial delay.

After the result and minimum time are ready, the snake completes its current step to an exact matrix cell before the 300 ms exit. Cancellation stops pending animations. Reduced motion skips the wait.

The snake uses discrete cell steps without interpolating positions. At completion its current frame is already aligned to the matrix, then the 300 ms exit starts.

The iframe starts immediately while app fonts load. React welcome text and controls stay hidden and inactive until the bounded font readiness gate resolves.

Recommendation artwork starts loading during intro. Matching waits for image load and decode before signaling readiness; failure or timeout does not block navigation. The loading title remains «Подбираем лучшую локацию».
