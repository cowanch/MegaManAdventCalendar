const DEFAULT_WIDTH = 1920;
const MOBILE_WIDTH = 768;

export function getXScale() {
  return document.body.clientWidth / DEFAULT_WIDTH;
}

export function isMobile() {
  return document.body.clientWidth <= MOBILE_WIDTH;
}
