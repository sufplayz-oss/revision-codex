/* Persistence layer: reads/writes app state to localStorage. */
(function (App) {
  var STORAGE_KEY = 'revisionCodex:v2';

  function todayKey() {
    return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  }
  App.todayKey = todayKey;

  function emptyTopicState() {
    return { totalSeconds: 0, sessionCount: 0, dailySeconds: {}, done: false };
  }

  function createEmptyState() {
    var subjects = {};
    App.SUBJECTS.forEach(function (subject) {
      var topics = {};
      App.getTopics(subject.id).forEach(function (topic) {
        topics[topic.id] = emptyTopicState();
      });
      subjects[subject.id] = { topics: topics };
    });
    return {
      version: 2,
      subjects: subjects,
      timer: { running: false, subjectId: null, topicId: null, startedAt: null, baseElapsedMs: 0 },
    };
  }

  function loadState() {
    var raw;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return createEmptyState();
    }
    if (!raw) return createEmptyState();

    try {
      var parsed = JSON.parse(raw);
      var empty = createEmptyState();
      empty.timer = parsed.timer || empty.timer;
      // Merge onto a fresh empty state so new/renamed topics introduced
      // later don't crash on old saved data.
      Object.keys(empty.subjects).forEach(function (subjectId) {
        var savedSubject = parsed.subjects && parsed.subjects[subjectId];
        if (!savedSubject) return;
        Object.keys(empty.subjects[subjectId].topics).forEach(function (topicId) {
          if (savedSubject.topics && savedSubject.topics[topicId]) {
            empty.subjects[subjectId].topics[topicId] = savedSubject.topics[topicId];
          }
        });
      });
      return empty;
    } catch (err) {
      return createEmptyState();
    }
  }
  App.loadState = loadState;

  App.saveState = function (state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      /* storage unavailable (private mode, quota) — fail silently */
    }
  };

  /** Records a finished session against a topic. */
  App.commitSession = function (state, subjectId, topicId, elapsedMs) {
    if (elapsedMs <= 0) return state;
    var seconds = Math.round(elapsedMs / 1000);
    var topicState = state.subjects[subjectId].topics[topicId];
    var day = todayKey();

    topicState.totalSeconds += seconds;
    topicState.sessionCount += 1;
    topicState.dailySeconds[day] = (topicState.dailySeconds[day] || 0) + seconds;
    return state;
  };

  App.subjectTotalSeconds = function (state, subjectId) {
    var topics = state.subjects[subjectId].topics;
    return Object.keys(topics).reduce(function (sum, id) { return sum + topics[id].totalSeconds; }, 0);
  };

  App.subjectSessionCount = function (state, subjectId) {
    var topics = state.subjects[subjectId].topics;
    return Object.keys(topics).reduce(function (sum, id) { return sum + topics[id].sessionCount; }, 0);
  };

  App.subjectSecondsOnDay = function (state, subjectId, day) {
    var topics = state.subjects[subjectId].topics;
    return Object.keys(topics).reduce(function (sum, id) {
      return sum + (topics[id].dailySeconds[day] || 0);
    }, 0);
  };

  /** Total seconds across every subject for a given date key. */
  App.secondsOnDay = function (state, day) {
    return App.SUBJECTS.reduce(function (sum, subject) {
      return sum + App.subjectSecondsOnDay(state, subject.id, day);
    }, 0);
  };

  App.subjectCompletedCount = function (state, subjectId, year) {
    var topics = App.getTopicsByYear(subjectId, year);
    return topics.filter(function (t) { return state.subjects[subjectId].topics[t.id].done; }).length;
  };
})(window.App = window.App || {});
