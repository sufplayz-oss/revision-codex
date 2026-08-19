/* App controller: routing between home/subject views, timer + checklist wiring.
   Subject/topic data is supplied by sync.js (Firestore); the in-progress
   timer is local-only per device. */
(function (App) {
  var subjects = null; // populated once Firestore delivers data (see App.onRemoteSubjects)
  var timer = App.loadTimer();

  var el = {
    todayDate: document.getElementById('todayDate'),
    nowPlaying: document.getElementById('nowPlaying'),
    nowPlayingTopic: document.getElementById('nowPlayingTopic'),
    nowPlayingSubject: document.getElementById('nowPlayingSubject'),
    nowPlayingTime: document.getElementById('nowPlayingTime'),
    nowPlayingStop: document.getElementById('nowPlayingStop'),

    homeView: document.getElementById('homeView'),
    weekChart: document.getElementById('weekChart'),
    homeToday: document.getElementById('homeToday'),
    homeWeekTotal: document.getElementById('homeWeekTotal'),
    homeAllTime: document.getElementById('homeAllTime'),
    subjectGrid: document.getElementById('subjectGrid'),
    quoteBody: document.getElementById('quoteBody'),
    quoteText: document.getElementById('quoteText'),
    quoteAttribution: document.getElementById('quoteAttribution'),
    nextQuoteBtn: document.getElementById('nextQuoteBtn'),

    subjectView: document.getElementById('subjectView'),
    backBtn: document.getElementById('backBtn'),
    subjectName: document.getElementById('subjectName'),
    subjectBoard: document.getElementById('subjectBoard'),
    subjectGardenMini: document.getElementById('subjectGardenMini'),
    statToday: document.getElementById('statToday'),
    statAllTime: document.getElementById('statAllTime'),
    statSessions: document.getElementById('statSessions'),
    topicYears: document.getElementById('topicYears'),
  };

  // ---- Sync bridge (sync.js fills in App.pushSubjects once signed in) ----

  App.onRemoteSubjects = function (remoteSubjects) {
    subjects = App.mergeSubjects(remoteSubjects);
    render();
  };

  function persistSubjects() {
    if (App.pushSubjects) App.pushSubjects(subjects);
  }

  // ---- Routing ----

  function currentRoute() {
    var hash = location.hash.replace(/^#\/?/, '');
    if (hash.indexOf('subject/') === 0) {
      var subjectId = hash.slice('subject/'.length);
      if (App.getSubject(subjectId)) return { view: 'subject', subjectId: subjectId };
    }
    return { view: 'home' };
  }

  function goHome() { location.hash = ''; }
  function goToSubject(id) { location.hash = '#subject/' + id; }

  window.addEventListener('hashchange', render);

  // ---- Timer actions ----

  function stopActiveTopic() {
    if (!timer.subjectId || !timer.topicId) return;
    var elapsed = App.stopAndCollect(timer);
    App.commitSession(subjects, timer.subjectId, timer.topicId, elapsed);
    timer.subjectId = null;
    timer.topicId = null;
    persistSubjects();
  }

  function toggleTopicTimer(subjectId, topicId) {
    var isActive = timer.running && timer.subjectId === subjectId && timer.topicId === topicId;
    stopActiveTopic();
    if (!isActive) {
      App.startTimer(timer, subjectId, topicId);
    }
    App.saveTimer(timer);
    render();
  }

  function toggleDone(subjectId, topicId) {
    var topicState = subjects[subjectId].topics[topicId];
    topicState.done = !topicState.done;
    persistSubjects();
    render();
  }

  // ---- Shared helpers ----

  function liveSecondsFor(subjectId, topicId) {
    if (timer.running && timer.subjectId === subjectId && timer.topicId === topicId) {
      return Math.floor(App.timerElapsedMs(timer) / 1000);
    }
    return 0;
  }

  function subjectHours(subjectId) {
    var live = timer.running && timer.subjectId === subjectId
      ? Math.floor(App.timerElapsedMs(timer) / 1000)
      : 0;
    return (App.subjectTotalSeconds(subjects, subjectId) + live) / 3600;
  }

  // ---- Now-playing bar ----

  function renderNowPlaying() {
    if (!timer.running) {
      el.nowPlaying.hidden = true;
      return;
    }
    var subject = App.getSubject(timer.subjectId);
    var topic = App.getTopic(timer.subjectId, timer.topicId);
    el.nowPlaying.hidden = false;
    el.nowPlaying.style.setProperty('--tab-color', subject.color);
    el.nowPlayingTopic.textContent = topic ? topic.name : '';
    el.nowPlayingSubject.textContent = subject ? '· ' + subject.name : '';
    el.nowPlayingTime.textContent = App.formatDuration(App.timerElapsedMs(timer));
  }

  el.nowPlayingStop.addEventListener('click', function () {
    stopActiveTopic();
    App.saveTimer(timer);
    render();
  });

  // ---- Home view ----

  function lastSevenDays() {
    var days = [];
    for (var i = 6; i >= 0; i--) {
      var d = new Date();
      d.setDate(d.getDate() - i);
      days.push(d);
    }
    return days;
  }

  function renderWeekChart() {
    var days = lastSevenDays();
    var values = days.map(function (d) {
      return App.secondsOnDay(subjects, d.toISOString().slice(0, 10));
    });
    var maxScale = Math.max.apply(Math, values.concat([3600]));

    el.weekChart.innerHTML = days.map(function (d, i) {
      var seconds = values[i];
      var heightPct = Math.max(seconds > 0 ? 6 : 2, (seconds / maxScale) * 100);
      var dayLabel = d.toLocaleDateString('en-GB', { weekday: 'short' }).slice(0, 2);
      var isToday = i === days.length - 1;
      return ''
        + '<div class="week-bar-column">'
        + '<div class="week-bar-track"><div class="week-bar' + (seconds > 0 ? ' has-value' : '') + '" style="height:' + heightPct + '%"></div></div>'
        + '<span class="week-bar-label' + (isToday ? ' is-today' : '') + '">' + dayLabel + '</span>'
        + '</div>';
    }).join('');

    var weekTotal = values.reduce(function (a, b) { return a + b; }, 0);
    var todaySeconds = values[values.length - 1];
    var allTime = App.SUBJECTS.reduce(function (sum, s) { return sum + App.subjectTotalSeconds(subjects, s.id); }, 0);
    el.homeToday.textContent = App.formatHoursMinutes(todaySeconds);
    el.homeWeekTotal.textContent = App.formatHoursMinutes(weekTotal);
    el.homeAllTime.textContent = App.formatHoursMinutes(allTime);
  }

  function renderSubjectGrid() {
    el.subjectGrid.innerHTML = App.SUBJECTS.map(function (subject) {
      var hours = subjectHours(subject.id);
      var stage = App.getGrowthStage(hours);
      var progress = App.getStageProgress(hours);
      var doneCount = App.subjectCompletedCount(subjects, subject.id, 'Y12') + App.subjectCompletedCount(subjects, subject.id, 'Y13');
      var totalCount = App.getTopics(subject.id).length;
      var isLive = timer.running && timer.subjectId === subject.id;

      return ''
        + '<button class="subject-card' + (isLive ? ' is-live' : '') + '" style="--plant-color:' + subject.color + '" data-subject-id="' + subject.id + '">'
        + '<div class="subject-card-plant">' + App.renderPlantSvg(stage.id) + '</div>'
        + '<div class="subject-card-info">'
        + '<span class="subject-card-name">' + subject.name + '</span>'
        + '<span class="subject-card-board">' + subject.board + '</span>'
        + '<div class="garden-progress-track"><div class="garden-progress-fill" style="width:' + (progress * 100) + '%"></div></div>'
        + '<span class="subject-card-meta">' + hours.toFixed(1) + 'h &middot; ' + stage.label + ' &middot; ' + doneCount + '/' + totalCount + ' topics</span>'
        + '</div>'
        + '<span class="subject-card-arrow" aria-hidden="true">&rarr;</span>'
        + '</button>';
    }).join('');

    Array.prototype.forEach.call(el.subjectGrid.querySelectorAll('.subject-card'), function (card) {
      card.addEventListener('click', function () {
        goToSubject(card.getAttribute('data-subject-id'));
      });
    });
  }

  function renderHome() {
    renderWeekChart();
    renderSubjectGrid();
  }

  // ---- Subject view ----

  function renderTopicRow(subject, topic) {
    var topicState = subjects[subject.id].topics[topic.id];
    var live = liveSecondsFor(subject.id, topic.id);
    var isActive = live > 0 || (timer.running && timer.subjectId === subject.id && timer.topicId === topic.id);
    var displaySeconds = topicState.totalSeconds + live;

    return ''
      + '<li class="topic-row' + (isActive ? ' active' : '') + (topicState.done ? ' done' : '') + '" data-topic-id="' + topic.id + '">'
      + '<button class="topic-checkbox" data-action="toggle-done" aria-label="Mark covered" aria-pressed="' + topicState.done + '">'
      + '<svg viewBox="0 0 16 16"><path d="M3 8.5 L6.5 12 L13 4" /></svg>'
      + '</button>'
      + '<div class="topic-info">'
      + '<span class="topic-unit">' + topic.unit + '</span>'
      + '<span class="topic-name">' + topic.name + '</span>'
      + '</div>'
      + '<span class="topic-time">' + App.formatDuration(displaySeconds * 1000).replace(/^00:/, '') + '</span>'
      + '<button class="topic-play" data-action="toggle-timer" aria-label="' + (isActive ? 'Stop' : 'Start') + '">'
      + (isActive
        ? '<svg viewBox="0 0 16 16"><rect x="3" y="3" width="10" height="10" rx="1.5" /></svg>'
        : '<svg viewBox="0 0 16 16"><path d="M4 2.5 L13 8 L4 13.5 Z" /></svg>')
      + '</button>'
      + '</li>';
  }

  function renderTopicYears(subject) {
    var years = ['Y12', 'Y13'];
    el.topicYears.innerHTML = years.map(function (year) {
      var topics = App.getTopicsByYear(subject.id, year);
      var doneCount = App.subjectCompletedCount(subjects, subject.id, year);
      return ''
        + '<section class="topic-year">'
        + '<div class="topic-year-header">'
        + '<h3>' + (year === 'Y12' ? 'Year 12' : 'Year 13') + '</h3>'
        + '<span class="topic-year-progress">' + doneCount + ' / ' + topics.length + ' covered</span>'
        + '</div>'
        + '<ul class="topic-list">' + topics.map(function (t) { return renderTopicRow(subject, t); }).join('') + '</ul>'
        + '</section>';
    }).join('');

    Array.prototype.forEach.call(el.topicYears.querySelectorAll('.topic-row'), function (row) {
      var topicId = row.getAttribute('data-topic-id');
      row.querySelector('[data-action="toggle-done"]').addEventListener('click', function () {
        toggleDone(subject.id, topicId);
      });
      row.querySelector('[data-action="toggle-timer"]').addEventListener('click', function () {
        toggleTopicTimer(subject.id, topicId);
      });
    });
  }

  function renderSubjectView(subjectId) {
    var subject = App.getSubject(subjectId);
    var hours = subjectHours(subjectId);
    var stage = App.getGrowthStage(hours);
    var progress = App.getStageProgress(hours);
    var live = timer.running && timer.subjectId === subjectId
      ? Math.floor(App.timerElapsedMs(timer) / 1000) : 0;
    var todaySeconds = App.subjectSecondsOnDay(subjects, subjectId, App.todayKey()) + live;

    el.subjectView.style.setProperty('--tab-color', subject.color);
    el.subjectName.textContent = subject.name;
    el.subjectBoard.textContent = subject.board;
    el.subjectBoard.style.color = subject.color;
    el.subjectGardenMini.style.setProperty('--plant-color', subject.color);
    el.subjectGardenMini.innerHTML = App.renderPlantSvg(stage.id)
      + '<div class="subject-garden-mini-info">'
      + '<span class="subject-garden-mini-stage">' + stage.label + '</span>'
      + '<div class="garden-progress-track"><div class="garden-progress-fill" style="width:' + (progress * 100) + '%"></div></div>'
      + '</div>';

    el.statToday.textContent = App.formatHoursMinutes(todaySeconds);
    el.statAllTime.textContent = App.formatHoursMinutes(App.subjectTotalSeconds(subjects, subjectId) + live);
    el.statSessions.textContent = String(App.subjectSessionCount(subjects, subjectId));

    renderTopicYears(subject);
  }

  // ---- Quotes ----

  var quoteIndex = -1;

  function showQuote(index) {
    var quote = App.QUOTES[index];
    el.quoteBody.classList.add('quote-fade-out');
    setTimeout(function () {
      el.quoteText.textContent = '“' + quote.text + '”';
      el.quoteAttribution.textContent = '— ' + quote.speaker;
      el.quoteBody.classList.remove('quote-fade-out');
    }, 200);
  }

  function nextQuote() {
    var next;
    do {
      next = Math.floor(Math.random() * App.QUOTES.length);
    } while (next === quoteIndex && App.QUOTES.length > 1);
    quoteIndex = next;
    showQuote(quoteIndex);
  }

  // ---- Top-level render ----

  function render() {
    var route = currentRoute();
    el.homeView.hidden = route.view !== 'home';
    el.subjectView.hidden = route.view !== 'subject';

    if (subjects) {
      if (route.view === 'subject') {
        renderSubjectView(route.subjectId);
      } else {
        renderHome();
      }
    }
    renderNowPlaying();
  }
  App.render = render;

  // ---- Wiring ----

  el.backBtn.addEventListener('click', goHome);
  el.nextQuoteBtn.addEventListener('click', nextQuote);

  window.addEventListener('beforeunload', function () {
    App.saveTimer(timer);
  });

  setInterval(function () {
    if (timer.running) {
      render();
      App.saveTimer(timer);
    }
  }, 1000);

  setInterval(nextQuote, 45000);

  function renderHeaderDate() {
    el.todayDate.textContent = new Date().toLocaleDateString('en-GB', {
      weekday: 'long', day: 'numeric', month: 'long',
    });
  }

  // ---- Theme ----

  var THEME_KEY = 'revisionCodex.theme';
  var themeToggle = document.getElementById('themeToggle');

  function applyTheme(theme) {
    if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
  }

  var currentTheme = localStorage.getItem(THEME_KEY)
    || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(currentTheme);

  themeToggle.addEventListener('click', function () {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, currentTheme);
    applyTheme(currentTheme);
  });

  renderHeaderDate();
  renderNowPlaying();
  nextQuote();
})(window.App = window.App || {});
