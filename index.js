import { mount } from './wromo-guard.js';

// We export the main widget object that contains the mount function
const LocalStorageWromoGuard = {
  mount: mount
};

// We allow default import
export default LocalStorageWromoGuard;

// Attach the widget directly to the window object for maximum flexibility in the browser
if (typeof window !== 'undefined') {
  window.LocalStorageWromoGuard = LocalStorageWromoGuard;
}