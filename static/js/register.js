document.getElementById('registerForm').addEventListener('submit', async function(event) {
    
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const messageElement = document.getElementById('message');

    try {
        const response = await fetch('/register', {
            method: 'POST',
            headers: {
                'Content-Type':'application/json',
            },
            body : JSON.stringify({username: username, password: password }),
        });

        const data = await response.json();

        if (response.ok) {
            messageElement.textContent = 'Registration Successful! You can now log in.';
            messageElement.style.color = 'green';

            window.location.href = '/show-login'
        }else{
            messageElement.textContent = 'Error: ' + data.message;
            messageElement.style.color = 'red'
        }
        } catch (error) {
            messageElement.textContent ='An error occurred. Please try again.';
            messageElement.style.color = 'red';
        }
});