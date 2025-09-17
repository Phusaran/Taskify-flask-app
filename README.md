# Taskify: A Full-Stack To-Do List Application

Taskify is a polished, full-stack web application designed for efficient daily task management. It features secure user registration and login, full CRUD (Create, Read, Update, Delete) functionality for tasks with due dates, and a dynamic user interface that updates in real-time without page reloads.



---
## Features

* **Secure User Authentication**: A clean and secure interface for user registration and login.
* **Full CRUD for Tasks**: Complete functionality to **C**reate, **R**ead, **U**pdate, and **D**elete tasks.
* **Due Dates**: Users can add a specific date and time to their tasks to manage deadlines effectively.
* **Dynamic UI**: The interface updates instantly without page reloads using the Fetch API.
* **Polished & Responsive Design**: A clean, card-based layout built with modern CSS that looks great on various screen sizes.

---
## Technologies Used

### Backend
* **Python / Flask**: For building the web server and RESTful API.
* **Flask-SQLAlchemy**: As an ORM for database interaction.
* **Flask-Login**: To manage user sessions and route protection.
* **PostgreSQL**: A robust relational database for data storage.

### Frontend
* **HTML5**
* **CSS3**
* **Vanilla JavaScript (ES6+)**: For all client-side logic and DOM manipulation.

---
## Getting Started

### Prerequisites
* Python 3.9+
* A running PostgreSQL server

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/YourUsername/Taskify-flask-app.git](https://github.com/YourUsername/Taskify-flask-app.git)
    cd Taskify-flask-app
    ```

2.  **Create and activate a virtual environment:**
    ```bash
    # For Windows
    python -m venv venv
    .\venv\Scripts\Activate.ps1
    ```

3.  **Install the required packages:**
    *(You need to create a `requirements.txt` file first by running `pip freeze > requirements.txt` in your project)*
    ```bash
    pip install -r requirements.txt
    ```

4.  **Set up the database:**
    * Create a PostgreSQL database named `taskify`.
    * Create a `.env` file in the project root and add your database URL:
        ```
        DATABASE_URL="postgresql://YOUR_USERNAME:YOUR_PASSWORD@localhost/taskify"
        ```

5.  **Initialize the database tables:**
    ```bash
    flask shell
    ```
    Inside the shell, run:
    ```python
    from app import db
    db.create_all()
    exit()
    ```

6.  **Run the application:**
    ```bash
    python app.py
    ```
