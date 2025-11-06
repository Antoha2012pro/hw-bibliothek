// import { error, success, alert, defaultModules } from '@pnotify/core/dist/PNotify.js';

// import * as PNotifyMobile from '@pnotify/mobile/dist/PNotifyMobile.js';
// import '@pnotify/core/dist/BrightTheme.css';
// import "@pnotify/mobile/dist/PNotifyMobile.css";
// import "@pnotify/core/dist/PNotify.css";

// defaultModules.set(PNotifyMobile, {});

import { alert, defaultModules } from '@pnotify/core';
import * as PNotifyMobile from '@pnotify/mobile';

defaultModules.set(PNotifyMobile, {});

alert({
  text: 'Notice me, senpai!',
});

const keys = ['q', 'w', 'e', 'r', 't', 'y'];

let currentIndex = 0;
let currentKeyIndex = 0;

const vidpovidEl = document.querySelector('#key');
const stanEl = document.querySelector('.stan-span');
const pidkazkaBtnEl = document.querySelector('.pidkazka-btn');
const onivitiBtnEl = document.querySelector('.onoviti-btn');

const resetAll = () => {
    currentIndex = Math.round(Math.random() * (keys.length - 1));
}
resetAll();

window.addEventListener('keydown', onKeyClick);
pidkazkaBtnEl.addEventListener('click', onBtnClick);
onivitiBtnEl.addEventListener('click', onOnovClick);

function onKeyClick(event) {
    if (event.key === keys[currentIndex]) {
        stanEl.classList.remove('red');
        stanEl.classList.add('green');
        stanEl.textContent = `Ви вийграли! :)`;
        currentKeyIndex += 1;
        // resetAll();
        // stanEl.classList.remove('red');
        // stanEl.classList.remove('green');
        // vidpovidEl.textContent = "";
    }
    if (event.key !== keys[currentIndex]) {
        stanEl.classList.remove('green');
        stanEl.classList.add('red');
        stanEl.textContent = `Ви програли! :(, спробуйте знову!`;
    }
}

function onBtnClick() {
    vidpovidEl.textContent = keys[currentIndex];
}

function onOnovClick() {
    resetAll();
    stanEl.classList.remove('green');
    stanEl.classList.remove('red');
    vidpovidEl.textContent = '---';
    stanEl.textContent = '---';
}