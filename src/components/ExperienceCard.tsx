type ExperienceCardProps = {
  title: string;
  activity: string;
  activityLabel: string;
  resultLabel: string;
  result?: string;
  metric?: string;
};

export function ExperienceCard({
  title,
  activity,
  activityLabel,
  resultLabel,
  result,
  metric,
}: ExperienceCardProps) {
  return (
    <article className={`experience-card${result ? " has-result" : ""}`}>
      <h4>{title}</h4>

      <div className="work-detail">
        <span>{activityLabel}</span>
        <p>{activity}</p>
      </div>

      {result && (
        <div className="work-detail work-result">
          <span>{resultLabel}</span>
          <div className="work-result-copy">
            {metric && <strong>{metric}</strong>}
            <p>{result}</p>
          </div>
        </div>
      )}
    </article>
  );
}
