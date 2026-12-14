/**
 * Lazy Firestore merge for the public project lists.
 *
 * Imported on demand (scroll / first interaction) so the initial page load
 * never waits on the Firebase SDK. Any failure resolves to the local
 * projects-data.js list, which is always the source of truth for rendering.
 */
import {
  getFirestore,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { app } from "./firebase-rtdb.js";

const KEEP_LOCAL_KEYS = [
  "liveUrl", "imageUrl", "imageUrl2", "imageUrls",
  "challenge", "problem", "solution", "outcome",
  "clientName", "description", "technologies", "techStack",
  "name", "industry", "type", "category"
];

const STORY_KEYS = ["challenge", "problem", "solution", "outcome"];
const FEE_PATTERN = /PKR|\$\d|\d{1,3}k\b/i;

export async function mergeRemoteProjects(localProjects) {
  const local = Array.isArray(localProjects) ? localProjects : [];
  const bySlug = {};

  local.forEach((project) => {
    if (project && project.slug) bySlug[project.slug] = Object.assign({}, project);
  });

  try {
    const db = getFirestore(app);
    const snapshot = await getDocs(collection(db, "portfolioProjects"));

    snapshot.forEach((doc) => {
      const data = doc.data() || {};
      const slug = data.slug || doc.id;

      if (data.published === false || data.hidden === true) {
        delete bySlug[slug];
        return;
      }

      const localProject = bySlug[slug] || {};
      const merged = Object.assign({}, localProject, data, {
        slug: slug,
        firestoreId: doc.id
      });

      // Never let empty Firestore fields wipe richer local case-study data.
      KEEP_LOCAL_KEYS.forEach((key) => {
        const remoteEmpty = merged[key] === "" || merged[key] == null
          || (Array.isArray(merged[key]) && !merged[key].length);
        const localHasValue = localProject[key] !== undefined && localProject[key] !== ""
          && !(Array.isArray(localProject[key]) && !localProject[key].length);
        if (remoteEmpty && localHasValue) merged[key] = localProject[key];
      });

      // Prefer local story copy when remote still contains old fee/PKR amounts.
      STORY_KEYS.forEach((key) => {
        const remote = data[key];
        const localValue = localProject[key];
        if (localValue && remote && FEE_PATTERN.test(String(remote))) {
          merged[key] = localValue;
        } else if (merged[key] && typeof window.stripProjectPrices === "function") {
          merged[key] = window.stripProjectPrices(merged[key]);
        }
      });

      // Never surface project prices from Firestore on the public site.
      delete merged.price;
      delete merged.priceWhy;
      bySlug[slug] = merged;
    });
  } catch (err) {
    return local;
  }

  const mergedList = Object.values(bySlug);
  window.projectsData = mergedList;
  return mergedList;
}
