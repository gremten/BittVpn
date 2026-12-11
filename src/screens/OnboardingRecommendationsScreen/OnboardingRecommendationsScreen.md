# OnboardingRecommendationsScreen

Shows the ranked offers from `src/config/locations.js`. App owns the selected goals, ranking and navigation. Without a result, the shared Card and LocationCard show their loading state. No loading error is defined for this iteration.

The first available result uses an inverted Card with a decorative dot silhouette, ping and a single card action. The remaining results use the shared recommendation variant of LocationCard. Both actions open the existing CountryScreen with the onboarding offer. Maintenance is last and has no action. MatchDots disappears for a single goal or a zero match.

The screen uses 16 px content insets, Telegram's app safe areas and the shared 0.985 card press. The back control and Telegram BackButton share the same App stack action. The silhouettes are schematic local artwork; the latency and availability are prototype fixtures, not network probes.
