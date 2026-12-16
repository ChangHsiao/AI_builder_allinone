// Tabler Icons v3.35.0, MIT license. See TABLER-LICENSE.txt.
const iconShapes = {
  "code": [["path", {"d": "M7 8l-4 4l4 4"}], ["path", {"d": "M17 8l4 4l-4 4"}], ["path", {"d": "M14 4l-4 16"}]],
  "photo": [["path", {"d": "M15 8h.01"}], ["path", {"d": "M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"}], ["path", {"d": "M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"}], ["path", {"d": "M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"}]],
  "pencil": [["path", {"d": "M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"}], ["path", {"d": "M13.5 6.5l4 4"}]],
  "school": [["path", {"d": "M22 9l-10 -4l-10 4l10 4l10 -4v6"}], ["path", {"d": "M6 10.6v5.4a6 3 0 0 0 12 0v-5.4"}]],
  "device-gamepad": [["path", {"d": "M2 8a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2z"}], ["path", {"d": "M6 12h4m-2 -2v4"}], ["path", {"d": "M15 11l0 .01"}], ["path", {"d": "M18 13l0 .01"}]],
  "stack-2": [["path", {"d": "M12 4l-8 4l8 4l8 -4l-8 -4"}], ["path", {"d": "M4 12l8 4l8 -4"}], ["path", {"d": "M4 16l8 4l8 -4"}]],
  "arrow-up-right": [["path", {"d": "M17 7l-10 10"}], ["path", {"d": "M8 7l9 0l0 9"}]],
  "arrow-right": [["path", {"d": "M5 12l14 0"}], ["path", {"d": "M13 18l6 -6"}], ["path", {"d": "M13 6l6 6"}]],
  "arrow-down": [["path", {"d": "M12 5l0 14"}], ["path", {"d": "M18 13l-6 6"}], ["path", {"d": "M6 13l6 6"}]],
  "arrow-up": [["path", {"d": "M12 5l0 14"}], ["path", {"d": "M18 11l-6 -6"}], ["path", {"d": "M6 11l6 -6"}]],
  "lock-check": [["path", {"d": "M11.5 21h-4.5a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v.5"}], ["path", {"d": "M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0"}], ["path", {"d": "M8 11v-4a4 4 0 1 1 8 0v4"}], ["path", {"d": "M15 19l2 2l4 -4"}]],
  "search": [["path", {"d": "M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"}], ["path", {"d": "M21 21l-6 -6"}]],
  "x": [["path", {"d": "M18 6l-12 12"}], ["path", {"d": "M6 6l12 12"}]],
  "copy": [["path", {"d": "M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z"}], ["path", {"d": "M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"}]],
  "layout-grid": [["path", {"d": "M4 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"}], ["path", {"d": "M14 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"}], ["path", {"d": "M4 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"}], ["path", {"d": "M14 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"}]],
  "browser": [["path", {"d": "M4 8h16"}], ["path", {"d": "M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"}], ["path", {"d": "M8 4v4"}]],
  "palette": [["path", {"d": "M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25"}], ["path", {"d": "M8.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"}], ["path", {"d": "M12.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"}], ["path", {"d": "M16.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"}]],
  "movie": [["path", {"d": "M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"}], ["path", {"d": "M8 4l0 16"}], ["path", {"d": "M16 4l0 16"}], ["path", {"d": "M4 8l4 0"}], ["path", {"d": "M4 16l4 0"}], ["path", {"d": "M4 12l16 0"}], ["path", {"d": "M16 8l4 0"}], ["path", {"d": "M16 16l4 0"}]],
  "presentation": [["path", {"d": "M3 4l18 0"}], ["path", {"d": "M4 4v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-10"}], ["path", {"d": "M12 16l0 4"}], ["path", {"d": "M9 20l6 0"}], ["path", {"d": "M8 12l3 -3l2 2l3 -3"}]],
  "chart-bar": [["path", {"d": "M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"}], ["path", {"d": "M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"}], ["path", {"d": "M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"}], ["path", {"d": "M4 20h14"}]],
  "books": [["path", {"d": "M5 4m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"}], ["path", {"d": "M9 4m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"}], ["path", {"d": "M5 8h4"}], ["path", {"d": "M9 16h4"}], ["path", {"d": "M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041z"}], ["path", {"d": "M14 9l4 -1"}], ["path", {"d": "M16 16l3.923 -.98"}]],
};

function renderIcons(root) {
  const namespace = "http://www.w3.org/2000/svg";
  for (const target of root.querySelectorAll("[data-icon]")) {
    const svg = document.createElementNS(namespace, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.65");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("aria-hidden", "true");
    for (const [tag, attributes] of iconShapes[target.dataset.icon]) {
      const shape = document.createElementNS(namespace, tag);
      for (const [name, value] of Object.entries(attributes)) {
        shape.setAttribute(name, value);
      }
      svg.append(shape);
    }
    target.replaceChildren(svg);
  }
}
