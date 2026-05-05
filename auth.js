document.addEventListener('DOMContentLoaded', () => {
    // 1. REGISTER LOGIC
    const regForm = document.getElementById('registerForm');
    if (regForm) {
        regForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // STOPS REFRESH
            
            const payload = {
                username: document.getElementById('regUser').value,
                email: document.getElementById('regEmail').value,
                password: document.getElementById('regPass').value
            };

            try {
                const res = await fetch('http://localhost:5001/api/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const data = await res.json();
                if (res.ok) {
                    localStorage.setItem('recklessUserId', data.userId);
                    localStorage.setItem('recklessUserName', data.username);
                    alert("Account Created! Redirecting home...");
                    window.location.href = 'home.html';
                } else {
                    alert(data.message);
                }
            } catch (err) {
                alert("Server connection failed. Is the terminal running server.js?");
            }
        });
    }

    // 2. LOGIN LOGIC
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // STOPS REFRESH
            
            const payload = {
                email: document.getElementById('loginEmail').value,
                password: document.getElementById('loginPass').value
            };

            try {
                const res = await fetch('http://localhost:5001/api/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const data = await res.json();
                if (res.ok) {
                    localStorage.setItem('recklessUserId', data.userId);
                    localStorage.setItem('recklessUserName', data.username);
                    window.location.href = 'home.html';
                } else {
                    alert("❌ " + data.message);
                }
            } catch (err) {
                alert("Server connection failed.");
            }
        });
    }
});