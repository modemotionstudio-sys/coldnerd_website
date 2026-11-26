/**
 * Trustpilot TrustBox shown next to the hero Download button.
 *
 * Copy the values from the TrustBox code in Trustpilot Business
 * (Integrations → TrustBox Library → pick a widget → "Get code"):
 *   data-businessunit-id → businessUnitId
 *   data-template-id     → templateId
 *   data-style-height    → height
 *
 * While businessUnitId or templateId is empty, nothing is shown.
 */
export const TRUSTPILOT = {
  businessUnitId: "6aeecf936c0eb68ba5bbd55c",
  // "Review Collector" (free plan). The "Mini" stars widget (53aa8807dec7e10d38f59f32, height 150px)
  // needs a paid Trustpilot plan; on the free plan Trustpilot only shows its logo.
  templateId: "56278e9abfbbba0bdcd568bc",
  height: "52px",
  // Box width. Below ~200px Trustpilot switches the button to a cramped two-line layout.
  width: "240px",
  // Trustpilot centres the ~182px button inside the 240px box; this pulls the box left by the empty
  // space so the button's edge lines up with the Download button (use "0px" for the Mini widget).
  nudgeLeft: "29px",
  profileUrl: "https://www.trustpilot.com/review/coldnerd.com",
};

export const isTrustpilotConfigured = () =>
  Boolean(TRUSTPILOT.businessUnitId && TRUSTPILOT.templateId);
