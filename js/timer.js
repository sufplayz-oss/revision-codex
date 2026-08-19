/* Timer logic: pure functions operating on state.timer, no DOM access. */
(function (App) {
  function elapsedMs(timer) {
    var running = timer.baseElapsedMs;
    if (timer.running && timer.startedAt) {
      running += Date.now() - timer.startedAt;
    }
    return running;
  }
  App.timerElapsedMs = elapsedMs;

  App.startTimer = function (timer, subjectId, topicId) {
    timer.running = true;
    timer.subjectId = subjectId;
    timer.topicId = topicId;
    timer.startedAt = Date.now();
  };

  App.pauseTimer = function (timer) {
    timer.baseElapsedMs = elapsedMs(timer);
    timer.running = false;
    timer.startedAt = null;
  };

  /** Stops the timer and returns the total elapsed ms, resetting it to zero. */
  App.stopAndCollect = function (timer) {
    var total = elapsedMs(timer);
    timer.running = false;
    timer.startedAt = null;
    timer.baseElapsedMs = 0;
    return total;
  };

  App.formatDuration = function (ms) {
    var totalSeconds = Math.floor(ms / 1000);
    var hours = Math.floor(totalSeconds / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;
    var pad = function (n) { return String(n).padStart(2, '0'); };
    return pad(hours) + ':' + pad(minutes) + ':' + pad(seconds);
  };

  App.formatHoursMinutes = function (totalSeconds) {
    var hours = Math.floor(totalSeconds / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    return hours + 'h ' + minutes + 'm';
  };
})(window.App = window.App || {});
