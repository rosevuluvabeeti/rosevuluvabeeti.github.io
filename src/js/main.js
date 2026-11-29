import { initResearchFlight } from "./features/research-flight.js";
import { initPortrait } from "./features/portrait.js";
import { initReadingShelf } from "./features/reading-shelf.js";
import { initInterests } from "./features/interests.js";
import { initCat } from "./features/cat.js";
import { initDialogs } from "./features/dialogs.js";
import { initContact } from "./features/contact.js";
import { initResponsiveImages } from "./features/responsive-images.js";

// Native modules are deferred, so the initial document is ready here.
// Keep the original initialization order and initialize each feature once.
initPortrait();
initReadingShelf();
initInterests();
initCat();
initDialogs();
initContact();
initResponsiveImages();

initResearchFlight();
