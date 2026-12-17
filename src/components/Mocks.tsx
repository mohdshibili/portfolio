// Small live-HTML product fragments shown on each project card.
import type { Project } from "../data";

function Backlog() {
  const rows = [
    ["Voice note", "Pickup Al Quoz → Drop JLT", "AED 85", "ok"],
    ["Notebook photo", "Diesel, Driver 3", "AED 120", "ok"],
    ["Typed text", "Pickup Deira → Drop Marina", "AED 95", "ok"],
    ["Notebook photo", "Amount unreadable", "check", "flag"],
  ];
  return (
    <div className="mock">
      <div className="mock-bar">
        <span>driver_records → ledger.xlsx</span>
        <span className="mock-pill">700–900 records</span>
      </div>
      <table className="mock-table">
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={r[3] === "flag" ? "is-flag" : ""}>
              <td>{r[0]}</td>
              <td>{r[1]}</td>
              <td className="num">{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mock-progress">
        <span style={{ width: "95%" }} />
      </div>
      <div className="mock-foot">
        <span>95% posted automatically</span>
        <span>5% to human review</span>
      </div>
    </div>
  );
}

function AuditIQ() {
  return (
    <div className="mock">
      <div className="mock-bar">
        <span>Auditor AI</span>
        <span className="mock-pill is-bad">Entry incorrect</span>
      </div>
      <div className="mock-je">
        <div>
          <span>Dr</span> Revenue <b>5,000</b>
        </div>
        <div>
          <span>Cr</span> Deferred income <b>5,000</b>
        </div>
      </div>
      <p className="mock-note">IFRS 15 · advance received before the service is delivered.</p>
      <div className="mock-je is-good">
        <div>
          <span>Dr</span> Cash <b>5,000</b>
        </div>
        <div>
          <span>Cr</span> Contract liability <b>5,000</b>
        </div>
      </div>
    </div>
  );
}

function Agents() {
  return (
    <div className="mock">
      <div className="mock-bar">
        <span>/client-files</span>
        <span className="mock-toggle">
          <i>Bookkeeping</i>
          <i className="on">Audit</i>
        </span>
      </div>
      <div className="mock-lanes">
        <div className="lane">
          <b>Reader</b>
          <span>48 bank lines, 31 invoices</span>
        </div>
        <div className="lane">
          <b>Matcher</b>
          <span>29 matched, 2 missing support</span>
        </div>
        <div className="lane is-flag">
          <b>Tester</b>
          <span>Duplicate payment, INV-1043</span>
        </div>
      </div>
    </div>
  );
}

function AccaMate() {
  return (
    <div className="mock">
      <div className="mock-bar">
        <span>accamate.pages.dev</span>
        <span className="mock-pill">SBR · Q 14 of 40</span>
      </div>
      <p className="mock-q">A parent acquires 80% of a subsidiary. Non-controlling interest is measured at fair value. Which is correct?</p>
      <div className="mock-opts">
        <span>Goodwill excludes NCI</span>
        <span className="on">Full goodwill is recognised</span>
        <span>NCI is a liability</span>
      </div>
    </div>
  );
}

function SignSafe() {
  return (
    <div className="mock">
      <div className="mock-bar">
        <span>SignSafe · enterprise file</span>
      </div>
      <ul className="mock-check">
        <li className="done">Udyam registration, Sep 2026</li>
        <li className="done">AWS startup credits</li>
        <li className="done">Microsoft Azure startup credits</li>
        <li>Kerala Startup Mission</li>
      </ul>
    </div>
  );
}

function Support() {
  return (
    <div className="mock">
      <div className="mock-bar">
        <span>Chat widget · WhatsApp</span>
        <span className="mock-pill">Hinglish</span>
      </div>
      <div className="mock-chat">
        <p className="in">Bhai, ye shoe size 9 mein milega?</p>
        <p className="out">Haan, size 9 stock mein hai. Delivery 2–3 din mein ho jayegi.</p>
        <p className="meta">Answered from: catalogue.pdf, page 4</p>
      </div>
    </div>
  );
}

function Club() {
  return (
    <div className="mock">
      <div className="mock-bar">
        <span>Club subscriptions</span>
        <span className="mock-pill">50 members</span>
      </div>
      <table className="mock-table">
        <tbody>
          <tr>
            <td>Member 01</td>
            <td>March</td>
            <td className="num">Paid</td>
          </tr>
          <tr className="is-flag">
            <td>Member 02</td>
            <td>March</td>
            <td className="num">Due</td>
          </tr>
          <tr>
            <td>Member 03</td>
            <td>March</td>
            <td className="num">Paid</td>
          </tr>
        </tbody>
      </table>
      <div className="mock-foot">
        <span>Collected to date</span>
        <span>Outstanding</span>
      </div>
    </div>
  );
}

export default function Mock({ kind }: { kind: Project["mock"] }) {
  switch (kind) {
    case "backlog":
      return <Backlog />;
    case "auditiq":
      return <AuditIQ />;
    case "agents":
      return <Agents />;
    case "accamate":
      return <AccaMate />;
    case "signsafe":
      return <SignSafe />;
    case "support":
      return <Support />;
    case "club":
      return <Club />;
  }
}
