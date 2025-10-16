# Lushlyrics Authentication Project 📜

## Overview 🚀
This project implements user authentication, authorization, and password recovery for Lushlyrics, a fictional music streaming website. It restricts anonymous access to the site and provides a user-friendly experience with modern UI/UX. Built with Django, Bootstrap, and crispy-forms, it ensures secure access, intuitive forms, and a sleek dashboard for music and playlists.

## Features 🎵
- 🖋️ **User Registration**: Form with client-side and server-side validation, powered by Django's `UserCreationForm`.
- 🔐 **Login/Logout**: Secure login with redirects, logout with confirmation, using Django's auth views.
- 📧 **Password Recovery**: Email-based reset (console in dev), with a clean multi-step workflow.
- 🎧 **Protected Dashboard**: Displays songs and playlists, restricted to authenticated users only.
- 👤 **Profile Page**: Shows user details like username, email, and join date.
- 🎨 **Custom UI/UX**: Responsive design with Bootstrap 5, Poppins font, Font Awesome icons, and JS validation for forms.

## Project Structure 📂
Below is the complete folder structure with descriptions:

```
lushlyrics_auth_project_updated/
├── manage.py                 # Django CLI entry point
├── lushlyrics/               # Main project folder
│   ├── __init__.py           # Marks directory as Python package
│   ├── asgi.py               # ASGI config for async deployment
│   ├── settings.py           # Project settings (apps, middleware, templates, etc.)
│   ├── urls.py               # Root URL routing
│   ├── wsgi.py               # WSGI config for deployment
├── auth_app/                 # App for authentication features
│   ├── __init__.py           # Package marker
│   ├── admin.py              # Admin panel config
│   ├── apps.py               # App config
│   ├── migrations/           # Database migrations
│   │   └── __init__.py
│   ├── models.py             # Empty (uses Django's built-in User model)
│   ├── tests.py              # Placeholder for tests
│   ├── urls.py               # URLs for auth (register, login, password reset)
│   ├── views.py              # Views for registration and root redirect
│   ├── templates/            # Auth templates
│   │   ├── base.html         # Base template with navbar, footer
│   │   ├── registration.html # Registration form
│   │   ├── login.html        # Login form
│   │   ├── password_reset.html # Password reset request form
│   │   ├── password_reset_done.html # Reset email sent confirmation
│   │   ├── password_reset_confirm.html # New password form
│   │   ├── password_reset_complete.html # Password reset success
├── music_app/                # App for music features
│   ├── __init__.py           # Package marker
│   ├── admin.py              # Admin config for Song/Playlist models
│   ├── apps.py               # App config
│   ├── forms.py              # Playlist creation form
│   ├── migrations/           # Database migrations
│   │   └── __init__.py
│   ├── models.py             # Song and Playlist models
│   ├── tests.py              # Placeholder for tests
│   ├── urls.py               # URLs for dashboard, profile, playlist
│   ├── views.py              # Views for dashboard, profile, playlist
│   ├── templates/            # Music templates
│   │   ├── dashboard.html    # Main dashboard with songs/playlists
│   │   ├── profile.html      # User profile page
│   │   ├── playlist_create.html # Playlist creation form
├── static/                   # Static assets
│   ├── css/
│   │   └── styles.css        # Custom styles (gradient, animations)
│   ├── js/
│   │   └── validation.js     # Client-side form validation
├── templates/                # Global templates
│   └── 404.html              # Custom 404 error page
├── requirements.txt          # Project dependencies
└── README.md                 # This file
```

## Setup ⚙️
1. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # Linux/Mac
   venv\Scripts\activate     # Windows
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run migrations:
   ```bash
   python manage.py makemigrations music_app
   python manage.py migrate
   ```
4. Create superuser (optional, for admin panel):
   ```bash
   python manage.py createsuperuser
   ```
5. Start the server:
   ```bash
   python manage.py runserver
   ```
6. Access at `http://127.0.0.1:8000/`.

## Adding Data 🎶
- Use the admin panel (`/admin/`) to add songs:
  ```python
  # Example in shell
  python manage.py shell
  >>> from music_app.models import Song
  >>> Song.objects.create(title="Sample Song", artist="Bro", audio_file="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3")
  ```
- Create playlists via the dashboard after login.

## Implementation Details 🛠️
### 1. Authentication & Authorization 🔒
- **Registration**: Uses Django's `UserCreationForm` for username/password fields. Custom view in `auth_app/views.py`:
  ```python
  def register(request):
      if request.method == 'POST':
          form = UserCreationForm(request.POST)
          if form.is_valid():
              form.save()
              messages.success(request, 'Account created successfully!')
              return redirect('login')
      else:
          form = UserCreationForm()
      return render(request, 'registration.html', {'form': form})
  ```
- **Login/Logout**: Leverages Django's `LoginView` and `LogoutView`. All non-auth pages (e.g., `/music/dashboard/`) are protected with `@login_required`.
- **Anonymous Access**: Root URL (`/`) redirects to dashboard, which requires login via `LOGIN_URL = '/login/'`.

### 2. Password Recovery 📧
- Uses Django's built-in password reset views (`PasswordResetView`, etc.) with custom templates. Email sent to console in dev:
  ```python
  # settings.py
  EMAIL_BACKEND = 'django.core.mail.backends.console.EmailBackend'
  ```
- Workflow: User enters email, gets reset link (console), sets new password, and logs in.

### 3. Dashboard & Music Features 🎧
- **Models**: `Song` (title, artist, audio_file) and `Playlist` (name, user, songs) in `music_app/models.py`:
  ```python
  class Song(models.Model):
      title = models.CharField(max_length=200)
      artist = models.CharField(max_length=200)
      audio_file = models.URLField(blank=True)

  class Playlist(models.Model):
      name = models.CharField(max_length=200)
      user = models.ForeignKey(User, on_delete=models.CASCADE)
      songs = models.ManyToManyField(Song, blank=True)
  ```
- **Dashboard**: Displays songs with HTML5 audio player and playlists. Uses `@login_required`:
  ```python
  @login_required
  def dashboard(request):
      songs = Song.objects.all()
      playlists = Playlist.objects.filter(user=request.user)
      return render(request, 'dashboard.html', {'songs': songs, 'playlists': playlists})
  ```

### 4. UI/UX 🎨
- **Bootstrap 5**: Responsive forms with `crispy-bootstrap5` for clean rendering.
- **Custom CSS**: Gradient background, Poppins font, and animations in `static/css/styles.css`:
  ```css
  body {
      background: linear-gradient(to bottom, #e0f7fa, #b3e5fc);
      font-family: 'Poppins', sans-serif;
  }
  ```
- **JS Validation**: Client-side checks for required fields in `static/js/validation.js`:
  ```javascript
  document.addEventListener('DOMContentLoaded', function() {
      const forms = document.querySelectorAll('#regForm, #loginForm');
      forms.forEach(form => {
          form.addEventListener('submit', function(event) {
              let valid = true;
              form.querySelectorAll('input[required]').forEach(input => {
                  if (!input.value.trim()) {
                      input.classList.add('is-invalid');
                      valid = false;
                  }
              });
              if (!valid) event.preventDefault();
          });
      });
  });
  ```

### 5. Error Handling 🛡️
- Custom 404 page (`templates/404.html`) with friendly message and links.
- Django's CSRF protection and password validators ensure security.

## Notes 📝
- **Production**: Change `SECRET_KEY`, set `DEBUG=False`, and use SMTP email backend (e.g., Gmail).
- **Enhancements**: Add email verification with `django-allauth` or 2FA with `django-otp` if needed.
- **Testing**: Register, login, reset password, and create playlists. Add songs via admin for dashboard content.

## Git Workflow 🌐
- Fork repo, clone, create branch (`feature/auth`), commit, and create PR.
- Example:
  ```bash
  git checkout -b feature/auth
  git add .
  git commit -m "Add auth and music features"
  git push origin feature/auth
  ```

This project is production-ready for a demo and showcases a secure, user-friendly music streaming platform. Enjoy, bro! 😎