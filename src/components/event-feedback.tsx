import type { EventFeedback } from "@/lib/site";

export function EventFeedbackCards({ feedback }: { feedback: EventFeedback[] }) {
  return (
    <div className="feedback-grid">
      {feedback.map((item) => (
        <article className={`feedback-card${item.quote ? "" : " feedback-placeholder"}`} key={item.id}>
          <span className="feedback-mark" aria-hidden="true">“</span>
          <p className="feedback-event">{item.event}</p>
          {item.quote ? (
            <>
              <blockquote><p>{item.quote}</p></blockquote>
              <p className="feedback-author">{item.clientName || "A Tio Philo guest"}</p>
            </>
          ) : (
            <>
              <p className="feedback-pending">A little note<br /><em>from our guests.</em></p>
              <p className="feedback-status">Guest feedback coming soon</p>
            </>
          )}
        </article>
      ))}
    </div>
  );
}
