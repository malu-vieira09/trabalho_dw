const loggedUser = JSON.parse(localStorage.getItem('loggedUser'));
if (!loggedUser) {
    window.location.href = 'index.html';
} else {
    document.getElementById('user-welcome').innerText = `Olá, ${loggedUser.name}`;
}

document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('loggedUser');
    window.location.href = 'index.html';
});