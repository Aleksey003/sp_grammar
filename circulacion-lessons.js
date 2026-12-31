// Збирає уроки теми «DGT · Circulación (A2)» з файлів circulacion-lessons-a/b/c.js.
// Кожна частина додає { start, lessons } у window.CIRC_PARTS.
(function () {
  const parts = (window.CIRC_PARTS || []).slice().sort((x, y) => x.start - y.start);
  window.CIRCULACION_LESSONS = parts.reduce((all, part) => all.concat(part.lessons), []);
})();
