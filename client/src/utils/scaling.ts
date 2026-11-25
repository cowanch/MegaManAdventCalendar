const DEFAULT_WIDTH = 1920;
const DEFAULT_HEIGHT = 1080;
const MOBILE_WIDTH = 768;

export function getXScale() {
  return document.body.clientWidth / DEFAULT_WIDTH;
}

export function getYScale() {
  return document.body.clientHeight / DEFAULT_HEIGHT;
}

export function isMobile() {
  return document.body.clientWidth <= MOBILE_WIDTH;
}
