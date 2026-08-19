/* Persistence: revision data (subjects/topics) syncs through Firestore
   (see sync.js); the in-progress timer stays local to each device. */
(function (App) {
  var TIMER_KEY = 'revisionCodex:timer';

  function todayKey() {
    return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  }
  App.todayKey = todayKey;

  function emptyTopicState() {
    return { totalSeconds: 0, sessionCount: 0, dailySeconds: {}, done: false };
  }

  App.createEmptySubjects = function () {
    var subjects = {};
    App.SUBJECTS.forEach(function (subject) {
      var topics = {};
      App.getTopics(subject.id).forEach(function (topic) {
        topics[topic.id] = emptyTopicState();
      });
      subjects[subject.id] = { topics: topics };
    });
    return subjects;
  };

  /** Merges saved subject data onto a fresh scaffold, so topics added or
   *  renamed later don't crash on old synced data. */
  App.mergeSubjects = function (saved) {
    var empty = App.createEmptySubjects();
    if (!saved) return empty;
    Object.keys(empty).forEach(function (subjectId) {
      var savedSubject = saved[subjectId];
      if (!savedSubject) return;
      Object.keys(empty[subjectId].topics).forEach(function (topicId) {
        if (savedSubject.topics && savedSubject.topics[topicId]) {
          empty[subjectId].topics[topicId] = savedSubject.topics[topicId];
        }
      });
    });
    return empty;
  };

  function emptyTimer() {
    return { running: false, subjectId: null, topicId: null, startedAt: null, baseElapsedMs: 0 };
  }

  App.loadTimer = function () {
    try {
      var raw = localStorage.getItem(TIMER_KEY);
      if (!raw) return emptyTimer();
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : emptyTimer();
    } catch (err) {
      return emptyTimer();
    }
  };

  App.saveTimer = function (timer) {
    try {
      localStorage.setItem(TIMER_KEY, JSON.stringify(timer));
    } catch (err) {
      /* storage unavailable (private mode, quota) — fail silently */
    }
  };

  /** Records a finished session against a topic. */
  App.commitSession = function (subjects, subjectId, topicId, elapsedMs) {
    if (elapsedMs <= 0) return subjects;
    var seconds = Math.round(elapsedMs / 1000);
    var topicState = subjects[subjectId].topics[topicId];
    var day = todayKey();

    topicState.totalSeconds += seconds;
    topicState.sessionCount += 1;
    topicState.dailySeconds[day] = (topicState.dailySeconds[day] || 0) + seconds;
    return subjects;
  };

  App.subjectTotalSeconds = function (subjects, subjectId) {
    var topics = subjects[subjectId].topics;
    return Object.keys(topics).reduce(function (sum, id) { return sum + topics[id].totalSeconds; }, 0);
  };

  App.subjectSessionCount = function (subjects, subjectId) {
    var topics = subjects[subjectId].topics;
    return Object.keys(topics).reduce(function (sum, id) { return sum + topics[id].sessionCount; }, 0);
  };

  App.subjectSecondsOnDay = function (subjects, subjectId, day) {
    var topics = subjects[subjectId].topics;
    return Object.keys(topics).reduce(function (sum, id) {
      return sum + (topics[id].dailySeconds[day] || 0);
    }, 0);
  };

  /** Total seconds across every subject for a given date key. */
  App.secondsOnDay = function (subjects, day) {
    return App.SUBJECTS.reduce(function (sum, subject) {
      return sum + App.subjectSecondsOnDay(subjects, subject.id, day);
    }, 0);
  };

  App.subjectCompletedCount = function (subjects, subjectId, year) {
    var topics = App.getTopicsByYear(subjectId, year);
    return topics.filter(function (t) { return subjects[subjectId].topics[t.id].done; }).length;
  };
})(window.App = window.App || {});
