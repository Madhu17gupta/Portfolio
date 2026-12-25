/**
 * Drawn layers for the project motion graphics, sharing the 16:10 preview
 * frame's 1440x900 coordinates. Their timelines live in lib/project-scenes.ts.
 * Without JavaScript or with reduced motion they rest in their final state.
 */

const BARCODE = [6, 3, 9, 3, 5, 10, 3, 6, 3, 8, 4, 3, 9, 5, 3, 7, 3, 10, 4, 6, 3, 8, 3, 5, 9, 3, 6, 4].map(
  (width, i, all) => ({ width, x: 210 + all.slice(0, i).reduce((sum, w) => sum + w + 5, 0) })
);

export function LabelPrinter() {
  return (
    <svg className="mg" viewBox="0 0 1440 900" aria-hidden="true">
      <circle className="mg-ring" cx="1313" cy="576" r="70" fill="none" stroke="#f0a365" strokeWidth="8" opacity="0" />
      {/* Nothing below the printer slot shows until it has been fed through */}
      <clipPath id="mg-slot"><rect width="1440" height="756" /></clipPath>
      <g clipPath="url(#mg-slot)"><g className="mg-label">
        <rect x="170" y="400" width="500" height="350" rx="14" fill="#fdfdf8" />
        <text x="210" y="466" fontSize="42" fontWeight="800" fill="#15202a">Maple Oat Cereal</text>
        <text x="210" y="508" fontSize="28" fill="#51606a">Honey &amp; Almond, 350 g</text>
        <text className="mg-price" x="206" y="626" fontSize="112" fontWeight="800" letterSpacing="-5" fill="#15202a">$4.29</text>
        <g className="mg-barcode" fill="#15202a">
          {BARCODE.map((bar) => (
            <rect key={bar.x} x={bar.x} y="656" width={bar.width} height="64" />
          ))}
        </g>
      </g></g>
      <g className="mg-printer">
        <rect x="100" y="752" width="640" height="190" rx="24" fill="#2b3640" />
        <rect x="140" y="752" width="560" height="14" rx="7" fill="#0a0f13" />
        <rect x="140" y="806" width="190" height="16" rx="8" fill="#46545f" />
        <circle className="mg-led" cx="680" cy="814" r="13" fill="#63cfbb" />
      </g>
      <rect className="mg-cut" x="150" y="746" width="540" height="7" fill="#f0a365" opacity="0" />
    </svg>
  );
}

/** Wireframe traced over the RETAIL ROCKETS home page, cleared by the rocket. */
export function RocketLaunch() {
  return (
    <>
      <div className="mg mg-cover" aria-hidden="true"><svg className="mg-sheet" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <rect width="1440" height="900" fill="#15174a" />
        <g className="mg-draw" fill="none" stroke="#7f8bf5" strokeWidth="4">
          <path d="M0 38H1440M0 121H1440M0 660H1440" />
          <rect x="145" y="52" width="60" height="58" rx="8" />
          <rect x="1193" y="54" width="113" height="52" rx="6" />
          <rect x="868" y="253" width="464" height="272" rx="26" />
          <path d="M868 500L1050 360L1160 440L1240 380L1332 470" />
          <rect x="120" y="484" width="220" height="56" rx="8" />
          <rect x="727" y="760" width="282" height="170" rx="24" />
          <rect x="1037" y="760" width="283" height="170" rx="24" />
        </g>
        <g className="mg-blocks" fill="#7f8bf5">
          <rect x="800" y="72" width="46" height="14" rx="7" />
          <rect x="874" y="72" width="63" height="14" rx="7" />
          <rect x="965" y="72" width="74" height="14" rx="7" />
          <rect x="1067" y="72" width="84" height="14" rx="7" />
          <rect x="120" y="246" width="570" height="38" rx="8" />
          <rect x="120" y="299" width="292" height="38" rx="8" />
          <rect x="120" y="373" width="441" height="14" rx="7" opacity=".6" />
          <rect x="120" y="402" width="510" height="14" rx="7" opacity=".6" />
          <rect x="120" y="431" width="456" height="14" rx="7" opacity=".6" />
          <rect x="120" y="776" width="346" height="32" rx="8" />
        </g>
      </svg></div>
      <svg className="mg mg-rocket" viewBox="0 0 1440 900" aria-hidden="true">
        <g transform="translate(720 0)">
          <path className="mg-flame" d="M-34 176C-30 250 -12 290 0 340C12 290 30 250 34 176Z" fill="#f0a365" />
          <path d="M-52 100L-96 190L-46 168ZM52 100L96 190L46 168Z" fill="#c96242" />
          <path d="M0 -80C48 -30 62 40 50 176H-50C-62 40 -48 -30 0 -80Z" fill="#fff" />
          <circle cy="46" r="23" fill="#15174a" stroke="#7f8bf5" strokeWidth="8" />
        </g>
      </svg>
    </>
  );
}

/** Floor plan that draws itself before the Spazio site is revealed. */
export function FloorPlan() {
  return (
    <div className="mg mg-cover" aria-hidden="true"><svg className="mg-sheet" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <rect width="1440" height="900" fill="#241c13" />
      <g className="mg-walls" fill="none" stroke="#c9a26b" strokeWidth="14" strokeLinecap="square">
        <path d="M620 750H240V150H1200V750H760" />
        <path d="M700 150V330M700 450V510H240" />
        <path d="M700 510H840M960 510H1200" />
      </g>
      <g className="mg-fittings" fill="none" stroke="#e6d3b3" strokeWidth="5">
        <path d="M620 750V610A140 140 0 0 1 760 750" />
        <path d="M700 450H580A120 120 0 0 1 700 330" />
        <path d="M840 510V390A120 120 0 0 1 960 510" />
        <rect x="290" y="200" width="200" height="230" rx="12" />
        <path d="M290 270H490M390 200V270" />
        <rect x="1010" y="200" width="140" height="80" rx="10" />
        <circle cx="850" cy="260" r="58" />
        <path d="M290 700V580H350V640H470V700Z" />
        <rect x="930" y="600" width="200" height="90" rx="10" />
      </g>
      <g className="mg-dims" stroke="#c9a26b" strokeWidth="3" fill="none">
        <path d="M240 90H1200M240 72V108M1200 72V108" />
        <path d="M1290 150V750M1272 150H1308M1272 750H1308" />
      </g>
    </svg></div>
  );
}
