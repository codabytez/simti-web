/**
 * Single source of truth for site-wide constants.
 *
 * `applyUrl` is the canonical application path. Applications are handled
 * entirely by Tix; the site does not collect applicant data itself.
 */
export const site = {
  name: "SIMTI",
  fullName: "Safe In My Skin Training Institute",
  /** Per the Cohort 2 curriculum document's sign-off. */
  tagline: "Barrier-First Science, Always",
  url: "https://safeinmyskintraininginstitute.com",
  email: "hello@safeinmyskintraininginstitute.com",
  /**
   * Set to `false` between cohorts: every Apply button and link is hidden, and
   * the closing CTA says applications will open soon instead of "now open".
   */
  applicationsOpen: false,
  /**
   * Christmas touches: snowfall on the hero and closing CTA, and a seasonal
   * greeting. `"auto"` shows them from 15 December to 6 January by the
   * visitor's date (see `useFestive`); `true` or `false` forces them on or off.
   */
  festive: "auto" as boolean | "auto",
  applyUrl: "https://tix.africa/discover/safe-in-my-skin-training-institute-simti-cohort-2",
  curriculumPdf: "/simti-cohort-2-curriculum.pdf",
  social: {
    instagram: "https://www.instagram.com/simti.institute",
    linkedin: "https://www.linkedin.com/company/simti/",
    facebook: "https://facebook.com/simti.institute",
    tiktok: "https://www.tiktok.com/@simti_institute",
  },
} as const;
