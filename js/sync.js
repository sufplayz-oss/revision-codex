/* Auth + Firestore sync. Loaded as a module so it can import the Firebase
   SDK; bridges into the classic app.js scripts via window.App. */
import { firebaseConfig } from './firebase-config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js';
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut,
  setPersistence, browserLocalPersistence,
} from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js';
import {
  getFirestore, doc, setDoc, onSnapshot,
} from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js';

(function () {
  var App = window.App;

  var loginScreen = document.getElementById('loginScreen');
  var appRoot = document.getElementById('appRoot');
  var loginForm = document.getElementById('loginForm');
  var loginEmail = document.getElementById('loginEmail');
  var loginPassword = document.getElementById('loginPassword');
  var loginError = document.getElementById('loginError');
  var signOutBtn = document.getElementById('signOutBtn');
  var syncStatusEl = document.getElementById('syncStatus');

  function setSyncStatus(state) {
    syncStatusEl.className = 'sync-status ' + state;
    syncStatusEl.textContent = state === 'synced' ? 'Synced' : state === 'syncing' ? 'Syncing…' : 'Offline';
  }

  function showApp() {
    loginScreen.classList.add('hidden');
    appRoot.classList.remove('hidden');
  }
  function showLogin() {
    appRoot.classList.add('hidden');
    loginScreen.classList.remove('hidden');
    loginPassword.value = '';
  }

  var app, auth, db;
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    setPersistence(auth, browserLocalPersistence).catch(function (e) { console.error(e); });
  } catch (e) {
    console.error(e);
  }

  var unsubscribeSnapshot = null;

  function listenToData(uid) {
    var ref = doc(db, 'users', uid, 'revisionCodex', 'data');

    App.pushSubjects = function (subjects) {
      setSyncStatus('syncing');
      return setDoc(ref, { subjects: subjects })
        .then(function () { setSyncStatus('synced'); })
        .catch(function (e) {
          console.error(e);
          setSyncStatus('error');
        });
    };

    unsubscribeSnapshot = onSnapshot(ref, function (snap) {
      if (snap.exists()) {
        App.onRemoteSubjects(snap.data().subjects);
      } else {
        var empty = App.createEmptySubjects();
        setDoc(ref, { subjects: empty });
        App.onRemoteSubjects(empty);
      }
      setSyncStatus('synced');
    }, function (err) {
      console.error(err);
      setSyncStatus('error');
    });
  }

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    loginError.textContent = '';
    signInWithEmailAndPassword(auth, loginEmail.value.trim(), loginPassword.value)
      .catch(function () {
        loginError.textContent = 'Sign-in failed — check your email and password.';
      });
  });

  signOutBtn.addEventListener('click', function () { signOut(auth); });

  if (auth) {
    onAuthStateChanged(auth, function (user) {
      if (unsubscribeSnapshot) { unsubscribeSnapshot(); unsubscribeSnapshot = null; }
      if (user) {
        App.pushSubjects = null;
        showApp();
        listenToData(user.uid);
      } else {
        App.pushSubjects = null;
        showLogin();
      }
    });
  } else {
    loginError.textContent = 'Sync is not configured — check firebase-config.js.';
  }
})();
