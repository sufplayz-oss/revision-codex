/* Subject configuration: the three A-Levels being tracked. */
(function (App) {
  App.SUBJECTS = [
    { id: 'ancient-history', name: 'Ancient History', board: 'OCR', color: 'var(--subject-ancient-history)' },
    { id: 'maths', name: 'Maths', board: 'OCR', color: 'var(--subject-maths)' },
    { id: 'economics', name: 'Economics', board: 'Edexcel', color: 'var(--subject-economics)' },
  ];

  App.getSubject = function (id) {
    return App.SUBJECTS.find(function (s) { return s.id === id; });
  };
})(window.App = window.App || {});
