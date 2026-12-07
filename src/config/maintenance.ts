/**
 * ─────────────────────────────────────────────────────────────
 *  MAINTENANCE SWITCH
 * ─────────────────────────────────────────────────────────────
 *  Want to work on the live site without visitors seeing changes?
 *
 *    1. Change `false` to `true` on the line below.
 *    2. Save, commit and push (the site redeploys in about 2 minutes).
 *    3. Visitors now see only the maintenance screen on every page.
 *
 *  When you're done, change it back to `false` and push again.
 *  While it is `true`, search engines are also told not to index the site.
 *
 *  You can preview the maintenance screen any time at /maintenance/
 * ─────────────────────────────────────────────────────────────
 */
export const MAINTENANCE_MODE = false;

export interface MaintenanceContent {
  eyebrow: string;
  /** Supports *accent* words. */
  title: string;
  message: string;
  /** Optional free text, e.g. "Expected back: 12 December, 10:00 (Sri Lanka time)". */
  expectedBack: string;
  /**
   * Optional date and time that switches on a live countdown, e.g.
   * "2026-12-12T10:00:00+05:30". Leave empty to hide the countdown.
   */
  expectedBackAt: string;
  /** Shown as a rotating "what we're doing" list. */
  tasks: string[];
}

export const maintenanceContent: MaintenanceContent = {
  eyebrow: "Scheduled maintenance",
  title: "We’re *tuning things up.*",
  message:
    "Senovra is briefly offline while we update the website. Everything will be back shortly.",
  expectedBack: "",
  expectedBackAt: "",
  tasks: ["Applying updates", "Running quality checks", "Optimising performance", "Final review"],
};