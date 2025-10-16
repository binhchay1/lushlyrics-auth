from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .models import Song, Playlist
from .forms import PlaylistForm

@login_required
def dashboard(request):
    songs = Song.objects.all()
    playlists = Playlist.objects.filter(user=request.user)
    return render(request, 'dashboard.html', {'songs': songs, 'playlists': playlists})

@login_required
def create_playlist(request):
    if request.method == 'POST':
        form = PlaylistForm(request.POST)
        if form.is_valid():
            playlist = form.save(commit=False)
            playlist.user = request.user
            playlist.save()
            messages.success(request, 'Playlist created successfully!')
            return redirect('dashboard')
    else:
        form = PlaylistForm()
    return render(request, 'playlist_create.html', {'form': form})

@login_required
def profile(request):
    return render(request, 'profile.html', {'user': request.user})