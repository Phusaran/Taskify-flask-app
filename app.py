import os
from flask import Flask, request, jsonify, render_template, redirect, url_for
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from flask_login import LoginManager, UserMixin, login_user, logout_user, login_required, current_user
from datetime import datetime
from dotenv import load_dotenv

db = SQLAlchemy()
app = Flask(__name__)

load_dotenv()

app.config['SECRET_KEY'] = 'a_default_secret_key'
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = 'show_login_page'

class User(UserMixin,db.Model):
    id = db.Column(db.Integer, primary_key= True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)

class Task(db.Model):
    id = db.Column(db.Integer, primary_key= True)
    title = db.Column(db.String(80), nullable=False)
    is_completed = db.Column(db.Boolean, default=False)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    due_date = db.Column(db.DateTime, nullable=True) 

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

@app.route('/')
def index():
    return redirect(url_for('show_login_page'))

@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    hashed_password = generate_password_hash(data['password'], method='pbkdf2:sha256')
    new_user = User(username=data['username'], password=hashed_password)
    db.session.add(new_user)
    db.session.commit()

    return jsonify({'message':'New user created successfully!'})
@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(username = data['username']).first()
    if not user or not check_password_hash(user.password, data['password']):
        return jsonify({'message': 'Invalid username or password'}), 401
    login_user(user)
    return jsonify({'message': 'Logged in successfully!'})

@app.route('/tasks')
@login_required
def tasks_page():
    tasks = Task.query.filter_by(user_id=current_user.id).all()
    return render_template('tasks.html', tasks=tasks)

@app.route('/show-register')
def show_register_page():
    return render_template('register.html')

@app.route('/show-login')
def show_login_page():
    return render_template('login.html')

@app.route('/api/tasks', methods=['POST'])
@login_required
def create_task():
    data = request.get_json()

    title = data.get('title')

    if not title or not title.strip():
        return jsonify({'message': 'Task title is required'}), 400 

    due_date_str = data.get('due_date')
    due_date_obj = None
    if due_date_str:
        due_date_obj = datetime.strptime(due_date_str, '%Y-%m-%dT%H:%M')

    new_task = Task(
        title=title,  
        user_id=current_user.id,
        due_date=due_date_obj
    )

    db.session.add(new_task)
    db.session.commit()
    db.session.refresh(new_task)

    return jsonify({
        'status': 'success',
        'task': {
            'id': new_task.id,
            'title': new_task.title,
            'is_completed': new_task.is_completed,
            'due_date': new_task.due_date.isoformat() if new_task.due_date else None
        }
    }), 201 
@app.route('/api/tasks/<int:task_id>', methods=['PUT'])
@login_required
def update_task(task_id):
    task = Task.query.get_or_404(task_id)

    if task.user_id != current_user.id:
        return jsonify({'message':'Unauthorized action'}), 403
    
    data = request.get_json()
    task.is_completed = data.get('is_completed', task.is_completed)
    db.session.commit()
    return jsonify({'message': 'Task updated successfully!'})

@app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
@login_required
def delete_task(task_id):
    task = Task.query.get_or_404(task_id)

    if task.user_id != current_user.id:
        return jsonify({'message':'Unauthorized action'}), 403
    
    db.session.delete(task)
    db.session.commit()
    return jsonify({'message': 'Task deleted successfully!'})



@app.route('/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('show_login_page'))

if __name__ == '__main__':
    app.run(debug=True)