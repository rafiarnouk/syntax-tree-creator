// Turns features on and off across the whole site. Flip a value and the dev
// server picks it up on reload; a deploy is needed for it to reach the live site.

export const FLAGS = {
  // The Bottom-up builder and its tab in the navbar.
  bottomUpBuilder: false,
  // The Compress button, which puts the whole tree on one line.
  compressButton: false,
  // The top-down editor as docked panels under its own app bar, instead of
  // controls floating over the panes.
  standardEditor: true,
};
