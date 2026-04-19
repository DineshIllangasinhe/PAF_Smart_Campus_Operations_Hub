import { useMemo, useState } from "react";
import { BookingPage } from "./features/booking/pages/BookingPage";
import { CataloguePage } from "./features/catalogue/pages/CataloguePage";
import { IdentityPage } from "./features/identity/pages/IdentityPage";
import { NotificationPage } from "./features/notification/pages/NotificationPage";
import { TicketingPage } from "./features/ticketing/pages/TicketingPage";

type ModuleTab = "A" | "B" | "C" | "D" | "E";

export default function App() {
  const [tab, setTab] = useState<ModuleTab>("A");

  const content = useMemo(() => {
    switch (tab) {
      case "A":
        return <CataloguePage />;
      case "B":
        return <BookingPage />;
      case "C":
        return <TicketingPage />;
      case "D":
        return <NotificationPage />;
      case "E":
        return <IdentityPage />;
      default:
        return <CataloguePage />;
    }
  }, [tab]);

  return (
    <>
      {tab !== "A" && (
        <header className="site-nav">
          <div className="site-nav__inner">
            <div className="logo">
              <span className="logo__mark">SC</span>
              <span className="logo__text">
                <span className="logo__name">Smart Campus</span>
                <span className="logo__tag">Operations Hub</span>
              </span>
            </div>
            <nav className="module-tabs" aria-label="Module navigation">
              {[
                ["A", "Facilities"],
                ["B", "Booking"],
                ["C", "Ticketing"],
                ["D", "Notifications"],
                ["E", "Identity"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`module-tab ${tab === id ? "module-tab--active" : ""}`}
                  onClick={() => setTab(id as ModuleTab)}
                >
                  {id}: {label}
                </button>
              ))}
            </nav>
          </div>
        </header>
      )}

      {tab === "A" ? (
        <div>
          <div style={{ position: "fixed", right: 16, top: 16, zIndex: 120 }}>
            <select className="input input--select" value={tab} onChange={(e) => setTab(e.target.value as ModuleTab)}>
              <option value="A">Module A - Facilities</option>
              <option value="B">Module B - Booking</option>
              <option value="C">Module C - Ticketing</option>
              <option value="D">Module D - Notifications</option>
              <option value="E">Module E - Identity</option>
            </select>
          </div>
          {content}
        </div>
      ) : (
        content
      )}
    </>
  );
}
