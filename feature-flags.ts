// Turns features on and off across the whole site. Flip a value and the dev
// server picks it up on reload; a deploy is needed for it to reach the live site.

export const FLAGS = {
  // The Bottom-up builder and its tab in the navbar.
  bottomUpBuilder: false,
  // The top-down editor fills the page under the navbar, instead of sitting
  // in a framed panel, and the navbar spans the full width.
  fullPageEditor: true,
  // The Compress button, which puts the whole tree on one line.
  compressButton: false,
};
