// Change this to your Render URL after deploying the backend
const LIVE_API = 'https://gridwatch-api-f8q0.onrender.com';

const API_URL = (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
  ? 'http://localhost:4000'
  : LIVE_API;

const AREAS = ['East Legon', 'Madina', 'Adenta', 'Legon', 'Osu', 'Spintex', 'Dansoman',
  'Kasoa', 'Tema Community 25', 'Adum', 'Ayeduase', 'Bantama'];
const BACKUPS = ['Inverter', 'Solar', 'Power Bank', 'Generator', 'None'];
const STATUSES = ['Power On', 'Outage', 'Low Voltage'];
const CATEGORIES = ['Surge Protection', 'Load Management', 'Battery Care', 'Generator Safety'];

function getToken() {
  return localStorage.getItem('token');
}

function getUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

function saveLogin(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

// sends a request to the backend and returns the JSON
async function api(path, method = 'GET', body = null) {
  const options = { method: method, headers: {} };
  if (getToken()) options.headers['Authorization'] = 'Bearer ' + getToken();
  if (body) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }

  const response = await fetch(API_URL + path, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

// stops people from putting HTML/scripts inside their notes
function escapeHtml(text) {
  if (text === null || text === undefined) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function timeAgo(date) {
  const minutes = Math.floor((Date.now() - new Date(date)) / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return minutes + ' min ago';
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours + ' hr ago';
  return Math.floor(hours / 24) + ' days ago';
}

function statusClass(status) {
  if (status === 'Power On') return 'on';
  if (status === 'Outage') return 'off';
  return 'low';
}

function fillOptions(select, items, firstOption) {
  let html = firstOption ? '<option value="">' + firstOption + '</option>' : '';
  items.forEach(item => {
    html += '<option>' + item + '</option>';
  });
  select.innerHTML = html;
}

// builds the navigation bar at the top of every page
function showNav() {
  const user = getUser();
  let links = '<a href="index.html">Reports</a> <a href="area.html">My Area</a> <a href="tips.html">Tips</a>';

  if (user) {
    if (user.role === 'admin') links += ' <a href="admin.html">Admin</a>';
    links += ' <a href="profile.html">Profile</a> <a href="#" onclick="logout()">Logout</a>';
  } else {
    links += ' <a href="login.html">Login</a> <a href="register.html">Register</a>';
  }

  document.getElementById('nav').innerHTML =
    '<div class="logo">⚡ GridWatch GH</div><div class="links">' + links + '</div>';
}

showNav();
