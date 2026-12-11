import { useId, useState } from 'react';
import { FAQS } from './faqs';
import './FaqAccordion.css';

function FaqAccordion() {
  const [openIds, setOpenIds] = useState([]);
  const id = useId();

  function handleToggle(faqId) {
    setOpenIds((current) =>
      current.includes(faqId)
        ? current.filter((item) => item !== faqId)
        : [...current, faqId],
    );
  }

  return (
    <section className="faq">
      <h2 className="faq__title">Questions About Reserving</h2>

      <div className="faq__list">
        {FAQS.map((faq) => {
          const isOpen = openIds.includes(faq.id);
          const panelId = `${id}-panel-${faq.id}`;

          return (
            <div className="faq__item" key={faq.id}>
              <h3 className="faq__heading">
                <button
                  className="faq__button"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(faq.id)}
                >
                  <span>{faq.question}</span>
                  <span className="faq__icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
              </h3>
              <div className="faq__panel" id={panelId} hidden={!isOpen}>
                <p className="faq__answer">{faq.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default FaqAccordion;