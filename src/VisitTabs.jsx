import { useId, useRef, useState } from 'react';
import './VisitTabs.css';

const TABS = [
  { id: 'hours', label: 'Hours' },
  { id: 'location', label: 'Location' },
  { id: 'parking', label: 'Parking' },
];

const HOURS = [
  { day: 'Monday', lunch: '10:00 AM – 3:00 PM', dinner: '5:00 PM – 9:30 PM' },
  { day: 'Tuesday', lunch: '10:00 AM – 3:00 PM', dinner: '5:00 PM – 9:30 PM' },
  { day: 'Wednesday', lunch: '10:00 AM – 3:00 PM', dinner: '5:00 PM – 9:30 PM' },
  { day: 'Thursday', lunch: '10:00 AM – 3:00 PM', dinner: '5:00 PM – 9:30 PM' },
  { day: 'Friday', lunch: '10:00 AM – 3:00 PM', dinner: '5:00 PM – 10:30 PM' },
  { day: 'Saturday', lunch: '9:30 AM – 3:00 PM', dinner: '5:00 PM – 10:30 PM' },
  { day: 'Sunday', lunch: '9:30 AM – 3:00 PM', dinner: '5:00 PM – 10:30 PM' },
];

function VisitTabs() {
  const [activeTab, setActiveTab] = useState('hours');
  const tabRefs = useRef([]);
  const id = useId();

  function getTabId(tabId) {
    return `${id}-tab-${tabId}`;
  }

  function getPanelId(tabId) {
    return `${id}-panel-${tabId}`;
  }

  function handleKeyDown(event, index) {
    let nextIndex;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = TABS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveTab(TABS[nextIndex].id);
    tabRefs.current[nextIndex].focus();
  }

  return (
    <div className="visit-tabs">
      <div className="visit-tabs__list" role="tablist" aria-label="Visit information">
        {TABS.map((tab, index) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              className={isActive ? 'visit-tabs__tab visit-tabs__tab--active' : 'visit-tabs__tab'}
              key={tab.id}
              type="button"
              role="tab"
              id={getTabId(tab.id)}
              aria-selected={isActive}
              aria-controls={getPanelId(tab.id)}
              tabIndex={isActive ? 0 : -1}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        className="visit-tabs__panel"
        role="tabpanel"
        id={getPanelId('hours')}
        aria-labelledby={getTabId('hours')}
        tabIndex={0}
        hidden={activeTab !== 'hours'}
      >
        <h2 className="visit-tabs__heading">Opening Hours</h2>
        <p className="visit-tabs__text visit-tabs__text--left">
          Dim sum is served every day at lunch, starting at 9:30 AM on weekends.
          We close from 3:00 PM to 5:00 PM while we prepare for dinner.
        </p>
        <table className="visit-tabs__table">
          <thead>
            <tr>
              <th scope="col">Day</th>
              <th scope="col">Dim Sum Lunch</th>
              <th scope="col">Dinner</th>
            </tr>
          </thead>
          <tbody>
            {HOURS.map((row) => (
              <tr key={row.day}>
                <th scope="row">{row.day}</th>
                <td>{row.lunch}</td>
                <td>{row.dinner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        className="visit-tabs__panel"
        role="tabpanel"
        id={getPanelId('location')}
        aria-labelledby={getTabId('location')}
        tabIndex={0}
        hidden={activeTab !== 'location'}
      >
        <h2 className="visit-tabs__heading">Find Us</h2>
        <address className="visit-tabs__address">
          888 H Street NW
          <br />
          Washington, DC 20001
        </address>
        <p className="visit-tabs__text">
          Phone: <a className="visit-tabs__link" href="tel:+12025550188">202-555-0188</a>
        </p>
        <p className="visit-tabs__text">
          In the heart of Chinatown, steps from Gallery Place–Chinatown Metro Station.
        </p>
      </div>

      <div
        className="visit-tabs__panel"
        role="tabpanel"
        id={getPanelId('parking')}
        aria-labelledby={getTabId('parking')}
        tabIndex={0}
        hidden={activeTab !== 'parking'}
      >
        <h2 className="visit-tabs__heading">Parking</h2>
        <ul className="visit-tabs__list-items">
          <li>Free parking for dining guests in the lot behind the restaurant.</li>
          <li>Metered street parking is available on H Street NW.</li>
        </ul>
      </div>
    </div>
  );
}

export default VisitTabs;