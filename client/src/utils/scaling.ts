const DEFAULT_WIDTH = 1920;
const DEFAULT_HEIGHT = 1080;
const MOBILE_WIDTH = 768;
const PORTRAIT_BORDER_WIDTH = 24;

export function getXScale() {
  return document.body.clientWidth / DEFAULT_WIDTH;
}

export function getYScale() {
  return document.body.clientHeight / DEFAULT_HEIGHT;
}

export function isMobile() {
  return document.body.clientWidth <= MOBILE_WIDTH;
}

export function getPortraitBorderWidth() {
  return PORTRAIT_BORDER_WIDTH * getYScale();
}

export function getDesignCoords(el: Element) {
  const app = document.getElementById("app");
  if (!app) {
    return undefined;
  }
  const appRect = app.getBoundingClientRect();
  const r = el.getBoundingClientRect();

  const sx = appRect.width / DEFAULT_WIDTH;
  const sy = appRect.height / DEFAULT_HEIGHT;

  return {
    x: ((r.left + r.right) / 2 - appRect.left) / sx,
    y: (r.bottom - appRect.top) / sy,
  };
}
