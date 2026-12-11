import { Block, Button, LocationCard, Skeleton } from '../../components/ui';
import MatchDots from '../../components/ui/MatchDots';
import './OnboardingRecommendationsScreen.css';

function TopRecommendation({ location, onClick }) {
  const { code, cardTitle, tags, matchedTags, pingMs, totalGoals, matchCount, matchPercent, price } = location;
  const orderedTags = [...matchedTags, ...tags.filter((tag) => !matchedTags.includes(tag))];
  return (
    <Block type="inverse" className="onboarding-top" data-figma-node="5053:5904">
      <div className="onboarding-top__body">
        <div>
          <h2>{cardTitle.toLowerCase()}</h2>
          <p className="onboarding-top__tags">
            {orderedTags.map((tag, index) => (
              <span key={tag} className={matchedTags.includes(tag) ? 'is-match' : undefined}>
                {tag.toLowerCase()}{index < orderedTags.length - 1 ? ', ' : ''}
              </span>
            ))}
          </p>
        </div>
      </div>
      <div className={`onboarding-top__art${code === 'DE' ? ' onboarding-top__art--germany' : ''}`}>
        {code === 'DE' && <img src={`${process.env.PUBLIC_URL}/intro/assets/onboarding-germany.svg`} width="151" height="148" alt="" />}
        <span className="onboarding-top__ping">
          <span className="onboarding-top__ping-label">{pingMs ?? '—'} мс</span>
        </span>
      </div>
      <div className="onboarding-top__footer">
        <div className="onboarding-top__match">
          <MatchDots total={totalGoals} filled={matchCount} color="inverted" />
          {matchCount > 0 && <span>{matchPercent}% метч</span>}
        </div>
        <Button className="onboarding-top__price" size="small" color="inverse" onClick={onClick}>
          {price} ₽ / мес
        </Button>
      </div>
    </Block>
  );
}

export default function OnboardingRecommendationsScreen({ locations = [], onBack, onOpenCountry }) {
  const [top, ...alternatives] = locations;
  const total = top?.totalGoals;
  const subtitle = total === 1
    ? 'Подобрали локации под твою цель'
    : `Подобрали локации под твои ${total} цели`;

  return (
    <section className="onboarding-recommendations" aria-labelledby="onboarding-recommendations-title">
      {onBack && (
        <header className="onboarding-recommendations__nav">
          <Button size="small" type="ghost" color="none" onClick={onBack}>‹ Назад</Button>
        </header>
      )}
      <div className="onboarding-recommendations__heading">
        <h1 id="onboarding-recommendations-title">Вот что тебе подойдёт</h1>
        {top ? <p>{subtitle}</p> : <Skeleton type="font" width={224} />}
      </div>
      {top ? (
        <TopRecommendation location={top} onClick={() => onOpenCountry(top.id)} />
      ) : <Block state="loading" className="onboarding-top--loading" />}
      <section className="onboarding-recommendations__alternatives" aria-labelledby="onboarding-alternatives-title">
        <h2 id="onboarding-alternatives-title">/ещё варианты</h2>
        <div className="onboarding-recommendations__list">
          {top ? alternatives.map((location) => (
            <LocationCard
              key={location.id}
              code={location.code}
              title={location.cardTitle}
              price={location.price}
              ping={location.pingMs}
              disabled={location.status === 'maintenance'}
              recommendation={location}
              onClick={() => onOpenCountry(location.id)}
            />
          )) : Array.from({ length: 6 }, (_, index) => (
            <LocationCard key={index} state="loading" className="onboarding-recommendations__item-loading" />
          ))}
        </div>
      </section>
    </section>
  );
}
