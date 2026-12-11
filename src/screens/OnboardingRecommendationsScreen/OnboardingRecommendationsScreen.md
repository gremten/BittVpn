# OnboardingRecommendationsScreen

Shows the ranked offers from `src/config/locations.js`. App owns the selected goals, ranking and navigation. Without a result, the shared Block and LocationCard show their loading state. No loading error is defined for this iteration.

The first available result uses the inverse Block from Figma `5053:5904` inside `5053:5156`. Its 16 px padding, 20 px radius and vertical match stack follow the design. Germany uses the original 151×148 SVG illustration exported from `5053:5156`. Its outlined fixture label is removed so the runtime ping can occupy the same position. Other locations keep their text ping until their authored illustrations are supplied. One shared inverse Button covers the block with its expanded hit area. The remaining results use the shared recommendation variant of LocationCard. Both actions open the existing CountryScreen with the onboarding offer. Maintenance is last and has no action. MatchDots disappears for a single goal or a zero match.

The screen uses 16 px content insets, Telegram's app safe areas and the shared 0.985 block press. Telegram uses its native BackButton. The in-page back control is only a browser fallback and follows the same stack action. The latency and availability are prototype fixtures.
