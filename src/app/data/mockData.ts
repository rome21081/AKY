export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  youtube: string;
  spotify: string;
  duration: number; // in seconds
  coverUrl: string;
  audioUrl?: string;
  lyrics?: string;
  chords?: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  tracks: Track[];
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  genre: string;
}

export const mockTracks: Track[] = [
  {
    id: '1',
    title: 'TIDES',
    artist: 'Music and Lyrics by: Patricia Ganaden, Chandler Kristian Rumeral, Nixon Calma Jr., Pia Ganaden, Kyla Rhyme Miguel, Manuel San Pedro, Kelvin Bastro, & Renelene Roldan (West Middle Philippines Annual Conference) With the help of: Alexis Sol Ganaden, Renelene Roldan, Ptr. Joseph Reyes, Rev. Cristine Atrero, & Kahlil G. Refuerzo Performed by: Patricia Ganaden & Chandler Kristian Rumeral',
    album: 'AKY5 - IKATLONG SIGLO NG PAPURI',
    youtube: 'https://www.youtube.com/watch?v=S_4rbUJN320&list=RDS_4rbUJN320&start_radio=1',
    spotify: 'https://open.spotify.com/track/1n9sXo2m7I',
    duration: 295,
    coverUrl: 'data:image/jpeg;base64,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',
    audioUrl: '/audio/tides.mp3',
    lyrics: `[Verse 1]
In the darkness, You are my light
In my weakness, You are my strength
In my struggles, You give me rest
Lord, You know all that I need

[Chorus]
I want to scream and shout
And I will be all out
To the one who gave me all
I will sing with all my soul
We'll give you shouts of praise
Captured in love and grace
'Cause You gave Your life for me
Uneveiled my eyes so I can see, Jesus

[Verse 2]
Your love completes me
You peace floods my soul
Where You will lead me, I will go
When the tides go up, I'll never be afraid
I'll never be afraid
'Cause I will call your name
The only name that saves

[Chorus]
I want to scream and shout
And I will be all out
To the one who gave me all
I will sing with all my soul
We'll give you shouts of praise
Captured in love and grace
'Cause You gave Your life for me
Uneveiled my eyes so I can see, Jesus

[Bridge]
Praise the Lord, our God and King
Praise the Lord over everything
He's the Anchor of our soul
He's the One who conquers all
He can take away your pain
Make the tides of sorrow end
Lift you up and make you whole
Giving praise to Him alone

[Outro]
All my life I give to thee
To the One who set me free, Jesus`,

    chords: `[Verse 1]
        D                   G
In the darkness, You are my light
       Bmin7                G
In my weakness, You are my strength
      D                    G
In my struggles, You give me rest
Bmin7           G         A
Lord, You know all that I need

[Chorus]
          D
I want to scream and shout
          Emin7
And I will be all out
      Bmin7
To the one who gave me all
A       G               Asus4
I will sing with all my soul
We'll give you shouts of praise
Captured in love and grace
'Cause You gave Your life for me
                                D
Uneveiled my eyes so I can see, Jesus

[Verse 2]
Your love completes me
You peace floods my soul
Where You will lead me, I will go
When the tides go up, I'll never be afraid
I'll never be afraid
        D/F#
'Cause I will call your name
    G                Asus4
The only name that saves

[Bridge]
D
      Praise the Lord, our God and King
Emin7
      Praise the Lord over everything
D/F#
      He's the Anchor of our soul
G                   Asus4
He's the One who conquers all
He can take away your pain
Make the tides of sorrow end
Lift you up and make you whole
Giving praise to Him alone

[Outro]
All my life I give to thee
To the One who set me free, Jesus`,

  },
  {
    id: '2',
    title: 'Electric Sunrise',
    artist: 'Neon Pulse',
    album: 'Digital Horizons',
    duration: 198,
    youtube: 'https://www.youtube.com/watch?v=Zs8n9Xo2m7I',
    spotify: 'https://open.spotify.com/track/1n9sXo2m7I',
    coverUrl: 'https://images.unsplash.com/photo-1551288449-085e5252e44e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwbXVzaWMlMjBhcnR3b3JrfGVufDF8fHx8MTc3NjE5NjU5OXww&ixlib=rb-4.1.0&q=80&w=1080',
    lyrics: `[Verse 1]
Neon lights paint the sky
Electric waves passing by
Feel the rhythm in the air
Digital love everywhere

[Chorus]
Electric sunrise, lighting up the night
Feel the energy, burning so bright
Electric sunrise, we're alive tonight
Dancing in the glow of electric light

[Verse 2]
Synthetic beats in my veins
Breaking through the chains
Lost in the sound we create
This moment can't wait`,
    chords: `[Verse 1]
E         Esus        E         Esus
Maaliwalas na kalangitan
E         Esus         E         Esus
Hatid sa aki’y kapayapaan 
E         Esus          E        Esus
Namamalas kahit sa tag-araw 
E         Esus           E      Esus
Nananatili panaho’y magbago man

[Pre-Chorus]
              D
At kahit na sa tag-ulan
           A/C#
Indak ay ilalaan
        B
Puso ay hahayaan
         A
Sa’yong layon sasayaw

              D
At kahit na sa tag-ulan
          A/C#
Indak ay ilalaan
            B
Puso ay hahayaan
         A
Sa’yong layon

[Chorus]
     E      D
Sasayaw sa buhos ng ulan 
   A/C#           A
Magtitiwala sa Iyo
      E                        F#
Sa tag-araw, o sa tag-ula’y napatunayang
D                              A
‘Di nagbabago ang pag-ibig Mo

[Verse 2]
Iyong bumuhos agos ng katuwiran
At mahugasan ang pusong sugatan
Kaligayahan ang makakamtan 
Bahaghari ang nasa hangganan

[Pre-Chorus]
Sa panahon ng tag-ulan
Indak ay ilalaan
Puso ay hahayaan
Sa’yong layon sasayaw

Sa panahon ng tag-ulan
Indak ay ilalaan
Puso ay hahayaang
Sa’yong layon 

[Chorus]
     E      D
Sasayaw sa buhos ng ulan 
   A/C#           A
Magtitiwala sa Iyo
      E                        F#
Sa tag-araw, o sa tag-ula’y napatunayang
D                              A
‘Di nagbabago ang pag-ibig Mo

     E      D
Sasayaw sa buhos ng ulan 
   A/C#           A
Magtitiwala sa Iyo
      E                        F#
Sa tag-araw, o sa tag-ula’y napatunayang
D                              A
‘Di nagbabago ang pag-ibig Mo

[Instrumental]
E - D - A/C# - A
E - D - A/C# - B

[Pre-Chorus]
Sa panahon ng tag-ulan
Indak ay ilalaan
Puso ay hahayaan
Sa’yong layon sasayaw

Sa panahon ng tag-ulan
Indak ay ilalaan
Puso ay hahayaan
Sa’yong layon

[Chorus]
G         D         A         Bm
Electric sunrise, lighting up the night
G         D         A         Bm
Feel the energy, burning so bright`,
  },
  {
    id: '3',
    title: 'Smooth Jazz Nights',
    artist: 'The Velvet Trio',
    album: 'Blue Notes',  
    youtube: 'https://www.youtube.com/watch?v=S_4rbUJN320&list=RDS_4rbUJN320&start_radio=1',
    spotify: 'https://open.spotify.com/track/1n9sXo2m7I',
    duration: 312,
    coverUrl: 'https://images.unsplash.com/photo-1681148773098-1460911e25a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwbXVzaWMlMjB2aW55bHxlbnwxfHx8fDE3NzYyNjMxNTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '4',
    title: 'Thunder Road',
    artist: 'Rogue Riders',
    album: 'Highway Anthems',
    youtube: 'https://www.youtube.com/watch?v=S_4rbUJN320&list=RDS_4rbUJN320&start_radio=1',
    spotify: 'https://open.spotify.com/track/1n9sXo2m7I',
    duration: 267,
    coverUrl: 'https://images.unsplash.com/photo-1747003869273-9fc7ad373137?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrJTIwY29uY2VydCUyMHN0YWdlfGVufDF8fHx8MTc3NjI1NTM5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '5',
    title: 'Neon Lights',
    artist: 'Crystal Pop',
    album: 'Glitter',
    youtube: 'https://www.youtube.com/watch?v=S_4rbUJN320&list=RDS_4rbUJN320&start_radio=1',
    spotify: 'https://open.spotify.com/track/1n9sXo2m7I',
    duration: 189,
    coverUrl: 'https://images.unsplash.com/photo-1760931657876-116605bd9dee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3AlMjBtdXNpYyUyMG5lb24lMjBsaWdodHN8ZW58MXx8fHwxNzc2MjYzMTU2fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '6',
    title: 'Street Rhythms',
    artist: 'Urban Flow',
    album: 'Concrete Jungle',
     youtube: 'https://www.youtube.com/watch?v=S_4rbUJN320&list=RDS_4rbUJN320&start_radio=1',
    spotify: 'https://open.spotify.com/track/1n9sXo2m7I',
    duration: 223,
    coverUrl: 'https://images.unsplash.com/photo-1637191173577-e9e8f1081396?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjB1cmJhbiUyMHN0cmVldHxlbnwxfHx8fDE3NzYyNjMxNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '7',
    title: 'Piano Concerto No. 5',
    artist: 'Symphony Orchestra',
    album: 'Classical Masterpieces',
     youtube: 'https://www.youtube.com/watch?v=S_4rbUJN320&list=RDS_4rbUJN320&start_radio=1',
    spotify: 'https://open.spotify.com/track/1n9sXo2m7I',
    duration: 445,
    coverUrl: 'https://images.unsplash.com/photo-1619159846911-3687cc9e9820?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljYWwlMjBtdXNpYyUyMHBpYW5vfGVufDF8fHx8MTc3NjI2MzE1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '8',
    title: 'Golden Hour',
    artist: 'Sunset Sessions',
    album: 'Acoustic Dreams',
     youtube: 'https://www.youtube.com/watch?v=S_4rbUJN320&list=RDS_4rbUJN320&start_radio=1',
    spotify: 'https://open.spotify.com/track/1n9sXo2m7I',
    duration: 256,  
    coverUrl: 'https://images.unsplash.com/photo-1466691008519-df7e0d26ec6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY291c3RpYyUyMGd1aXRhciUyMHN1bnNldHxlbnwxfHx8fDE3NzYyNjMxNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '9',
    title: 'Bass Drop',
    artist: 'DJ Voltage',
    album: 'Festival Hits',
     youtube: 'https://www.youtube.com/watch?v=S_4rbUJN320&list=RDS_4rbUJN320&start_radio=1',
    spotify: 'https://open.spotify.com/track/1n9sXo2m7I',
    duration: 201,
    coverUrl: 'https://images.unsplash.com/photo-1660634049510-0d9989823b9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZG0lMjBmZXN0aXZhbCUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYyNjMxNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '10',
    title: 'Chill Vibes',
    artist: 'Lo-Fi Beats',
    album: 'Study Sessions',
     youtube: 'https://www.youtube.com/watch?v=S_4rbUJN320&list=RDS_4rbUJN320&start_radio=1',
    spotify: 'https://open.spotify.com/track/1n9sXo2m7I',
    duration: 178,
    coverUrl: 'https://images.unsplash.com/photo-1592671191757-c73712620c4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyJTIwaW5kaWUlMjBtdXNpY3xlbnwxfHx8fDE3NzYyMTI4Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export const mockPlaylists: Playlist[] = [
  {
    id: 'p1',
    name: 'Today\'s Top Hits',
    description: 'The hottest tracks right now',
    coverUrl: 'https://images.unsplash.com/photo-1760931657876-116605bd9dee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3AlMjBtdXNpYyUyMG5lb24lMjBsaWdodHN8ZW58MXx8fHwxNzc2MjYzMTU2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tracks: mockTracks.slice(0, 5),
  },
  {
    id: 'p2',
    name: 'Chill Lounge',
    description: 'Relax and unwind with these smooth tracks',
    coverUrl: 'https://images.unsplash.com/photo-1466691008519-df7e0d26ec6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY291c3RpYyUyMGd1aXRhciUyMHN1bnNldHxlbnwxfHx8fDE3NzYyNjMxNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tracks: mockTracks.slice(2, 7),
  },
  {
    id: 'p3',
    name: 'Workout Mix',
    description: 'High energy tracks to keep you moving',
    coverUrl: 'https://images.unsplash.com/photo-1660634049510-0d9989823b9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZG0lMjBmZXN0aXZhbCUyMGxpZ2h0c3xlbnwxfHx8fDE3NzYyNjMxNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tracks: mockTracks.slice(1, 6),
  },
  {
    id: 'p4',
    name: 'Jazz Classics',
    description: 'Timeless jazz performances',
    coverUrl: 'https://images.unsplash.com/photo-1681148773098-1460911e25a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwbXVzaWMlMjB2aW55bHxlbnwxfHx8fDE3NzYyNjMxNTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tracks: mockTracks.slice(2, 8),
  },
  {
    id: 'p5',
    name: 'Rock Anthems',
    description: 'The best of rock music',
    coverUrl: 'https://images.unsplash.com/photo-1747003869273-9fc7ad373137?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrJTIwY29uY2VydCUyMHN0YWdlfGVufDF8fHx8MTc3NjI1NTM5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    tracks: mockTracks.slice(3, 9),
  },
  {
    id: 'p6',
    name: 'Electronic Essentials',
    description: 'Modern electronic beats',
    coverUrl: 'https://images.unsplash.com/photo-1551288449-085e5252e44e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwbXVzaWMlMjBhcnR3b3JrfGVufDF8fHx8MTc3NjE5NjU5OXww&ixlib=rb-4.1.0&q=80&w=1080',
    tracks: mockTracks.slice(1, 7),
  },
];

export const mockArtists: Artist[] = [
  { id: 'a1', name: 'Luna Wave', imageUrl: mockTracks[0].coverUrl, genre: 'Indie' },
  { id: 'a2', name: 'Neon Pulse', imageUrl: mockTracks[1].coverUrl, genre: 'Electronic' },
  { id: 'a3', name: 'The Velvet Trio', imageUrl: mockTracks[2].coverUrl, genre: 'Jazz' },
  { id: 'a4', name: 'Rogue Riders', imageUrl: mockTracks[3].coverUrl, genre: 'Rock' },
  { id: 'a5', name: 'Crystal Pop', imageUrl: mockTracks[4].coverUrl, genre: 'Pop' },
  { id: 'a6', name: 'Urban Flow', imageUrl: mockTracks[5].coverUrl, genre: 'Hip Hop' },
];

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}