import { Item, ImdbRef, SpotifyRef, Ticket } from '../../classes'

const moviesData:any = {
    "tt0081505":                          new ImdbRef({ type: 'imdb_ref', id: 'the_shining', 
        name: 'The Shining', imdb_ref: 'tt0081505', icon: 'https://m.media-amazon.com/images/M/MV5BNmM5ZThhY2ItOGRjOS00NzZiLWEwYTItNDgyMjFkOTgxMmRiXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0062622":                 new ImdbRef({ type: 'imdb_ref', id: '2001_a_space_odyssey', 
        name: '2001: A Space Odyssey', imdb_ref: 'tt0062622', icon: 'https://m.media-amazon.com/images/M/MV5BNjU0NDFkMTQtZWY5OS00MmZhLTg3Y2QtZmJhMzMzMWYyYjc2XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0095016":                             new ImdbRef({ type: 'imdb_ref', id: 'die_hard', 
        name: 'Die Hard', imdb_ref: 'tt0095016', icon: 'https://m.media-amazon.com/images/M/MV5BMGNlYmM1NmQtYWExMS00NmRjLTg5ZmEtMmYyYzJkMzljYWMxXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0073195":                                 new ImdbRef({ type: 'imdb_ref', id: 'jaws', 
        name: 'Jaws', imdb_ref: 'tt0073195', icon: 'https://m.media-amazon.com/images/M/MV5BYjViNDQzNmUtYzkxZi00NTk5LTljMmItYjJlZmZkODIxNjU1XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0232500":             new ImdbRef({ type: 'imdb_ref', id: 'the_fast_and_the_furious', 
        name: 'The Fast and The Furious', imdb_ref: 'tt0232500', icon: 'https://m.media-amazon.com/images/M/MV5BZGRiMDE1NTMtMThmZS00YjE4LWI1ODQtNjRkZGZlOTg2MGE1XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0117571":                               new ImdbRef({ type: 'imdb_ref', id: 'scream', 
        name: 'Scream', imdb_ref: 'tt0117571', icon: 'https://m.media-amazon.com/images/M/MV5BMjA2NjU5MTg5OF5BMl5BanBnXkFtZTgwOTkyMzQxMDE@._V1_.jpg' 
    }),
    "tt0240772":                       new ImdbRef({ type: 'imdb_ref', id: "ocean's eleven", 
        name: "Ocean's Eleven", imdb_ref: 'tt0240772', icon: 'https://m.media-amazon.com/images/M/MV5BMmNhZDkxYTgtMDM3ZC00NTQ3LWFjZTUtNzc1Y2QyNWZjNDRmXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0314331":                        new ImdbRef({ type: 'imdb_ref', id: 'love actually', 
        name: 'Love Actually', imdb_ref: 'tt0314331', icon: 'https://m.media-amazon.com/images/M/MV5BYWRlZjcwYTgtYWJkOS00MGYwLTk3Y2ItNmU4NTg5Nzg2YTQ2XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0092099":                              new ImdbRef({ type: 'imdb_ref', id: 'top gun', 
        name: 'Top Gun', imdb_ref: 'tt0092099', icon: 'https://m.media-amazon.com/images/M/MV5BZmVjNzQ3MjYtYTZiNC00Y2YzLWExZTEtMTM2ZDllNDI0MzgyXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt1375666":                            new ImdbRef({ type: 'imdb_ref', id: 'inception', 
        name: 'Inception', imdb_ref: 'tt1375666', icon: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg' 
    }),
    "tt0372784":                        new ImdbRef({ type: 'imdb_ref', id: 'batman begins', 
        name: 'Batman Begins', imdb_ref: 'tt0372784', icon: 'https://m.media-amazon.com/images/M/MV5BMzA2NDQzZDEtNDU5Ni00YTlkLTg2OWEtYmQwM2Y1YTBjMjFjXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt2294629":                               new ImdbRef({ type: 'imdb_ref', id: 'frozen', 
        name: 'Frozen', imdb_ref: 'tt2294629', icon: 'https://m.media-amazon.com/images/M/MV5BMTQ1MjQwMTE5OF5BMl5BanBnXkFtZTgwNjk3MTcyMDE@._V1_.jpg' 
    }),
    "tt0110357":                        new ImdbRef({ type: 'imdb_ref', id: 'the_lion_king', 
        name: 'The Lion King', imdb_ref: 'tt0110357', icon: 'https://m.media-amazon.com/images/M/MV5BZGRiZDZhZjItM2M3ZC00Y2IyLTk3Y2MtMWY5YjliNDFkZTJlXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0114369":                                new ImdbRef({ type: 'imdb_ref', id: 'se7en', 
        name: 'Se7en', imdb_ref: 'tt0114369', icon: 'https://m.media-amazon.com/images/M/MV5BY2IzNzMxZjctZjUxZi00YzAxLTk3ZjMtODFjODdhMDU5NDM1XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt6751668":                             new ImdbRef({ type: 'imdb_ref', id: 'parasite', 
        name: 'Parasite', imdb_ref: 'tt6751668', icon: 'https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0079501":                              new ImdbRef({ type: 'imdb_ref', id: 'mad_max', 
        name: 'Mad Max', imdb_ref: 'tt0079501', icon: 'https://m.media-amazon.com/images/M/MV5BMTM4Mjg5ODEzMV5BMl5BanBnXkFtZTcwMDc3NDk0NA@@._V1_.jpg' 
    }),
    "tt0083658":                         new ImdbRef({ type: 'imdb_ref', id: 'blade_runner', 
        name: 'Blade Runner', imdb_ref: 'tt0083658', icon: 'https://m.media-amazon.com/images/M/MV5BOWQ4YTBmNTQtMDYxMC00NGFjLTkwOGQtNzdhNmY1Nzc1MzUxXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0060196":        new ImdbRef({ type: 'imdb_ref', id: 'the_good_the_bad_and_the_ugly', 
        name: 'The Good, the Bad, and the Ugly', imdb_ref: 'tt0060196', icon: 'https://m.media-amazon.com/images/M/MV5BMWM5ZjQxM2YtNDlmYi00ZDNhLWI4MWUtN2VkYjBlMTY1ZTkwXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0133093":                           new ImdbRef({ type: 'imdb_ref', id: 'the_matrix', 
        name: 'The Matrix', imdb_ref: 'tt0133093', icon: 'https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0017136":                           new ImdbRef({ type: 'imdb_ref', id: 'metropolis', 
        name: 'Metropolis', imdb_ref: 'tt0017136', icon: 'https://m.media-amazon.com/images/M/MV5BMjhjMGYyMjAtMzJkYy00NzhlLWIwY2MtMWQ2ODIxZDUyOGYyXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0076759":                            new ImdbRef({ type: 'imdb_ref', id: 'star_wars', 
        name: 'Star Wars', imdb_ref: 'tt0076759', icon: 'https://m.media-amazon.com/images/M/MV5BOGUwMDk0Y2MtNjBlNi00NmRiLTk2MWYtMGMyMDlhYmI4ZDBjXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0107290":                        new ImdbRef({ type: 'imdb_ref', id: 'jurassic_park', 
        name: 'Jurassic Park', imdb_ref: 'tt0107290', icon: 'https://m.media-amazon.com/images/M/MV5BMjM2MDgxMDg0Nl5BMl5BanBnXkFtZTgwNTM2OTM5NDE@._V1_.jpg' 
    }),
    "tt0110912":                          new ImdbRef({ type: 'imdb_ref', id: 'pulp_fiction', 
        name: 'Pulp Fiction', imdb_ref: 'tt0110912', icon: 'https://m.media-amazon.com/images/M/MV5BYTViYTE3ZGQtNDBlMC00ZTAyLTkyODMtZGRiZDg0MjA2YThkXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0105236":                       new ImdbRef({ type: 'imdb_ref', id: 'reservoir_dogs', 
        name: 'Reservoir Dogs', imdb_ref: 'tt0105236', icon: 'https://m.media-amazon.com/images/M/MV5BMmMzYjg4NDctYWY0Mi00OGViLWIzMTMtYWNlZGY5ZDJmYjk3XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0246578":                         new ImdbRef({ type: 'imdb_ref', id: 'donnie_darko', 
        name: 'Donnie Darko', imdb_ref: 'tt0246578', icon: 'https://m.media-amazon.com/images/M/MV5BMWE3NTYzZmEtM2U5MS00MDZhLTk2ZTQtZTgzNjg0ZGQ5ZjM0XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0111161":             new ImdbRef({ type: 'imdb_ref', id: 'the_shawshank_redemption', 
        name: 'The Shawshank Redemption', imdb_ref: 'tt0111161', icon: 'https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0169547":                      new ImdbRef({ type: 'imdb_ref', id: 'american_beauty', 
        name: 'American Beauty', imdb_ref: 'tt0169547', icon: 'https://m.media-amazon.com/images/M/MV5BMDI1MDE0OTMtMmI2MS00Yjc2LTg2MTItMWExYTg5NzA1OGUzXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0084827":                                 new ImdbRef({ type: 'imdb_ref', id: 'tron', 
        name: 'Tron', imdb_ref: 'tt0084827', icon: 'https://m.media-amazon.com/images/M/MV5BMTA4Y2VjOWEtMWQ5MS00YWU5LTkxZTMtNzVmMDYyNWFiODU5XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0113497":                              new ImdbRef({ type: 'imdb_ref', id: 'jumanji', 
        name: 'Jumanji', imdb_ref: 'tt0113497', icon: 'https://m.media-amazon.com/images/M/MV5BYTFkMjFmODgtYzRiZi00NmQwLTliZWMtMzRhMWQ5ZmY3ZDExXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0024216":                            new ImdbRef({ type: 'imdb_ref', id: 'king_kong', 
        name: 'King Kong', imdb_ref: 'tt0024216', icon: 'https://m.media-amazon.com/images/M/MV5BYmFmNTFlN2QtZmEzNS00MTRmLWE1ZGUtODk5YzY1ZTkzMGUzXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt2872718":                         new ImdbRef({ type: 'imdb_ref', id: 'nightcrawler', 
        name: 'Nightcrawler', imdb_ref: 'tt2872718', icon: 'https://m.media-amazon.com/images/M/MV5BYjMwMmI5MWQtOTU4OS00OTAyLTg0OTYtNmQ5YzExZTQ3ZWJhXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt1049413":                                   new ImdbRef({ type: 'imdb_ref', id: 'up', 
        name: 'Up', imdb_ref: 'tt1049413', icon: 'https://m.media-amazon.com/images/M/MV5BNmI1ZTc5MWMtMDYyOS00ZDc2LTkzOTAtNjQ4NWIxNjYyNDgzXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0068646":                        new ImdbRef({ type: 'imdb_ref', id: 'the_godfather', 
        name: 'The Godfather', imdb_ref: 'tt0068646', icon: 'https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0078788":                       new ImdbRef({ type: 'imdb_ref', id: 'apocalypse_now', 
        name: 'Apocalypse Now', imdb_ref: 'tt0078788', icon: 'https://m.media-amazon.com/images/M/MV5BZDhiMTljYjYtODc1Yy00MmEwLTg2OTYtYmE1YTRmNDE4MmEwXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0264464":                  new ImdbRef({ type: 'imdb_ref', id: 'catch_me_if_you_can', 
        name: 'Catch Me If You Can', imdb_ref: 'tt0264464', icon: 'https://m.media-amazon.com/images/M/MV5BMTY5MzYzNjc5NV5BMl5BanBnXkFtZTYwNTUyNTc2._V1_.jpg' 
    }),
    "tt1670345":                       new ImdbRef({ type: 'imdb_ref', id: 'now_you_see_me', 
        name: 'Now You See Me', imdb_ref: 'tt1670345', icon: 'https://m.media-amazon.com/images/M/MV5BMTY0NDY3MDMxN15BMl5BanBnXkFtZTcwOTM5NzMzOQ@@._V1_.jpg' 
    }),
    "tt0038650":                new ImdbRef({ type: 'imdb_ref', id: "it's_a_wonderful_life", 
        name: "It's a Wonderful Life", imdb_ref: 'tt0038650', icon: 'https://m.media-amazon.com/images/M/MV5BMDM4OWFhYjEtNTE5Yy00NjcyLTg5N2UtZDQwNDZlYjlmNDU5XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0099785":                           new ImdbRef({ type: 'imdb_ref', id: 'home_alone', 
        name: 'Home Alone', imdb_ref: 'tt0099785', icon: 'https://m.media-amazon.com/images/M/MV5BNzNmNmQ2ZDEtMTc1MS00NjNiLThlMGUtZmQxNTg1Nzg5NWMzXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0499549":                               new ImdbRef({ type: 'imdb_ref', id: 'avatar', 
        name: 'Avatar', imdb_ref: 'tt0499549', icon: 'https://m.media-amazon.com/images/M/MV5BMDEzMmQwZjctZWU2My00MWNlLWE0NjItMDJlYTRlNGJiZjcyXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0209163":                    new ImdbRef({ type: 'imdb_ref', id: 'the_mummy_returns', 
        name: 'The Mummy Returns', imdb_ref: 'tt0209163', icon: 'https://m.media-amazon.com/images/M/MV5BMjdiYzVlNjUtNGI5MC00MDE5LTk0MmQtNDc0YzIzOGRmMDNkXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0087332":                         new ImdbRef({ type: 'imdb_ref', id: 'ghostbusters', 
        name: 'Ghostbusters', imdb_ref: 'tt0087332', icon: 'https://m.media-amazon.com/images/M/MV5BYWE0YzYxNDUtMjk2ZC00NTEyLWE1MjktNzFkMjdjOWEwNTcyXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0075148":                                new ImdbRef({ type: 'imdb_ref', id: 'rocky', 
        name: 'Rocky', imdb_ref: 'tt0075148', icon: 'https://m.media-amazon.com/images/M/MV5BZDEyY2M2MGMtYjg5OC00ZWFjLWFkZDQtNmQzZTdiYmYzZTBkXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0081398":                          new ImdbRef({ type: 'imdb_ref', id: 'raging_bull', 
        name: 'Raging Bull', imdb_ref: 'tt0081398', icon: 'https://m.media-amazon.com/images/M/MV5BMjlkYmYyZWQtNTZkOS00ZjA0LWEwNWUtNzE2ZGNiYjg0MjA2XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0075314":                          new ImdbRef({ type: 'imdb_ref', id: 'taxi_driver', 
        name: 'Taxi Driver', imdb_ref: 'tt0075314', icon: 'https://m.media-amazon.com/images/M/MV5BZDNhMGYwM2UtMTdlZS00MGQ1LWI2YzAtODY5YWI1MjYyNzRmXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0443706":                               new ImdbRef({ type: 'imdb_ref', id: 'zodiac', 
        name: 'Zodiac', imdb_ref: 'tt0443706', icon: 'https://m.media-amazon.com/images/M/MV5BNDFkMTRkZmQtM2I0NC00NjJjLWJlMDctNTNiZWYxYzhjZDZiXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt1457767":                        new ImdbRef({ type: 'imdb_ref', id: 'the_conjuring', 
        name: 'The Conjuring', imdb_ref: 'tt1457767', icon: 'https://m.media-amazon.com/images/M/MV5BMTM3NjA1NDMyMV5BMl5BanBnXkFtZTcwMDQzNDMzOQ@@._V1_.jpg' 
    }),
    "tt0114709":                            new ImdbRef({ type: 'imdb_ref', id: 'toy_story', 
        name: 'Toy Story', imdb_ref: 'tt0114709', icon: 'https://m.media-amazon.com/images/M/MV5BZTA3OWVjOWItNjE1NS00NzZiLWE1MjgtZDZhMWI1ZTlkNzYwXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0371746":                             new ImdbRef({ type: 'imdb_ref', id: 'iron_man', 
        name: 'Iron Man', imdb_ref: 'tt0371746', icon: 'https://m.media-amazon.com/images/M/MV5BMTczNTI2ODUwOF5BMl5BanBnXkFtZTcwMTU0NTIzMw@@._V1_.jpg' 
    }),
    "tt0050083":                         new ImdbRef({ type: 'imdb_ref', id: '12_angry_men', 
        name: '12 Angry Men', imdb_ref: 'tt0050083', icon: 'https://m.media-amazon.com/images/M/MV5BYjE4NzdmOTYtYjc5Yi00YzBiLWEzNDEtNTgxZGQ2MWVkN2NiXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0088247":                            new ImdbRef({ type: 'imdb_ref', id: 'the_terminator', 
        name: 'The Terminator', imdb_ref: 'tt0088247', icon: 'https://m.media-amazon.com/images/M/MV5BZmE0YzIxM2QtMGNlMi00MjRmLWE3MWMtOWQzMGVjMmU0YTFmXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt2096673":                           new ImdbRef({ type: 'imdb_ref', id: 'inside_out', 
        name: 'Inside Out', imdb_ref: 'tt2096673', icon: 'https://m.media-amazon.com/images/M/MV5BOTgxMDQwMDk0OF5BMl5BanBnXkFtZTgwNjU5OTg2NDE@._V1_.jpg' 
    }),
    "tt0034583":                            new ImdbRef({ type: 'imdb_ref', id: 'casablanca', 
        name: 'Casablanca', imdb_ref: 'tt0034583', icon: 'https://m.media-amazon.com/images/M/MV5BNWEzN2U1YTYtYTQyMS00NTVkLWE2NGQtZWFlMmM0MDNjMmRiXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0033467":                         new ImdbRef({ type: 'imdb_ref', id: 'citizen_kane', 
        name: 'Citizen Kane', imdb_ref: 'tt0033467', icon: 'https://m.media-amazon.com/images/M/MV5BYjk1ZDJlMmUtOWQ0Zi00MDM5LTk1OGYtODczNjFmMGYwZGVkXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0047396":                          new ImdbRef({ type: 'imdb_ref', id: 'rear_window', 
        name: 'Rear Window', imdb_ref: 'tt0047396', icon: 'https://m.media-amazon.com/images/M/MV5BODZhOWI1ODgtMzdiOS00YjNkLTgwOGUtYmIyZDg5ZmQwMzQ1XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0054331":                            new ImdbRef({ type: 'imdb_ref', id: 'spartacus', 
        name: 'Spartacus', imdb_ref: 'tt0054331', icon: 'https://m.media-amazon.com/images/M/MV5BMTcyOThhYzktMTYyMi00NDU5LWExZWMtOWUzNGJiZGFlMWQwXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0032138":                     new ImdbRef({ type: 'imdb_ref', id: 'the_wizard_of_oz', 
        name: 'The Wizard of Oz', imdb_ref: 'tt0032138', icon: 'https://m.media-amazon.com/images/M/MV5BYWRmY2I0MGItYTQ0OC00NWZmLWIwMDktYjJlNDc0MzVhMmViXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0286106":                                new ImdbRef({ type: 'imdb_ref', id: 'signs', 
        name: 'Signs', imdb_ref: 'tt0286106', icon: 'https://m.media-amazon.com/images/M/MV5BNDUwMDUyMDAyNF5BMl5BanBnXkFtZTYwMDQ3NzM3._V1_.jpg' 
    }),
    "tt0021814":                              new ImdbRef({ type: 'imdb_ref', id: 'dracula', 
        name: 'Dracula', imdb_ref: 'tt0021814', icon: 'https://m.media-amazon.com/images/M/MV5BMzFmYWU1OTUtODIwOS00NmJjLWEwMjQtOGNhZTMwMGI2MTRiXkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0482571":                         new ImdbRef({ type: 'imdb_ref', id: 'the_prestige', 
        name: 'The Prestige', imdb_ref: 'tt0482571', icon: 'https://m.media-amazon.com/images/M/MV5BMTM3MzQ5MjQ5OF5BMl5BanBnXkFtZTcwMTQ3NzMzMw@@._V1_.jpg' 
    }),
    "tt0031381":                   new ImdbRef({ type: 'imdb_ref', id: 'gone_with_the_wind', 
        name: 'Gone with the Wind', imdb_ref: 'tt0031381', icon: 'https://m.media-amazon.com/images/M/MV5BYmYxZTE3YzMtYmE2Yy00NmFlLTkzYTAtYTAzN2IzNDFkN2E0XkEyXkFqcGc@._V1_.jpg' 
    }),
    "tt0043014":                     new ImdbRef({ type: 'imdb_ref', id: 'sunset_boulevard', 
        name: 'Sunset Boulevard', imdb_ref: 'tt0043014', icon: 'https://m.media-amazon.com/images/M/MV5BMTU0NTkyNzYwMF5BMl5BanBnXkFtZTgwMDU0NDk5MTI@._V1_.jpg' 
    })
}


const dndSpellsData:any = {
    'dnd2014_acid_arrow':                           new Item({ type: 'api', id: 'acid-arrow', 
        name: 'Acid Arrow', path: 'https://www.dnd5eapi.co/api/2014/spells/acid-arrow' }),
    'dnd2014_acid_splash':                          new Item({ type: 'api', id: 'acid-splash', 
        name: 'Acid Splash', path: 'https://www.dnd5eapi.co/api/2014/spells/acid-splash' }),
    'dnd2014_aid':                                  new Item({ type: 'api', id: 'aid', 
        name: 'Aid', path: 'https://www.dnd5eapi.co/api/2014/spells/aid' }),
    'dnd2014_animal_friendship':                    new Item({ type: 'api', id: 'animal-friendship', 
        name: 'Animal Friendship', path: 'https://www.dnd5eapi.co/api/2014/spells/animal-friendship' }),
    'dnd2014_animate_dead':                         new Item({ type: 'api', id: 'animate-dead', 
        name: 'Animate Dead', path: 'https://www.dnd5eapi.co/api/2014/spells/animate-dead' }),
    'dnd2014_barkskin':                             new Item({ type: 'api', id: 'barkskin', 
        name: 'Barkskin', path: 'https://www.dnd5eapi.co/api/2014/spells/barkskin' }),
    'dnd2014_branding_smite':                       new Item({ type: 'api', id: 'branding-smite', 
        name: 'Branding Smite', path: 'https://www.dnd5eapi.co/api/2014/spells/branding-smite' }),
    'dnd2014_clone':                                new Item({ type: 'api', id: 'clone', 
        name: 'Clone', path: 'https://www.dnd5eapi.co/api/2014/spells/clone' }),
    'dnd2014_color_spray':                          new Item({ type: 'api', id: 'color-spray', 
        name: 'Color Spray', path: 'https://www.dnd5eapi.co/api/2014/spells/color-spray' }),
    'dnd2014_counterspell':                         new Item({ type: 'api', id: 'counterspell', 
        name: 'Counterspell', path: 'https://www.dnd5eapi.co/api/2014/spells/counterspell' }),
    'dnd2014_detect_magic':                         new Item({ type: 'api', id: 'detect-magic', 
        name: 'Detect Magic', path: 'https://www.dnd5eapi.co/api/2014/spells/detect-magic' }),
    'dnd2014_disintegrate':                         new Item({ type: 'api', id: 'disintegrate', 
        name: 'Disintegrate', path: 'https://www.dnd5eapi.co/api/2014/spells/disintegrate' }),
    'dnd2014_earthquake':                           new Item({ type: 'api', id: 'earthquake', 
        name: 'Earthquake', path: 'https://www.dnd5eapi.co/api/2014/spells/earthquake' }),
    'dnd2014_entangle':                             new Item({ type: 'api', id: 'entangle', 
        name: 'Entangle', path: 'https://www.dnd5eapi.co/api/2014/spells/entangle' }),
    'dnd2014_fire_bolt':                            new Item({ type: 'api', id: 'fire-bolt', 
        name: 'Fire Bolt', path: 'https://www.dnd5eapi.co/api/2014/spells/fire-bolt' }),
    'dnd2014_glibness':                             new Item({ type: 'api', id: 'glibness', 
        name: 'Glibness', path: 'https://www.dnd5eapi.co/api/2014/spells/glibness' }),
    'dnd2014_haste':                                new Item({ type: 'api', id: 'haste', 
        name: 'Haste', path: 'https://www.dnd5eapi.co/api/2014/spells/haste' }),
    'dnd2014_heal':                                 new Item({ type: 'api', id: 'heal', 
        name: 'Heal', path: 'https://www.dnd5eapi.co/api/2014/spells/heal' }),
    'dnd2014_identify':                             new Item({ type: 'api', id: 'identify', 
        name: 'Identify', path: 'https://www.dnd5eapi.co/api/2014/spells/identify' }),
    'dnd2014_insect_plague':                        new Item({ type: 'api', id: 'insect-plague', 
        name: 'Insect Plague', path: 'https://www.dnd5eapi.co/api/2014/spells/insect-plague' }),
    'dnd2014_knock':                                new Item({ type: 'api', id: 'knock', 
        name: 'Knock', path: 'https://www.dnd5eapi.co/api/2014/spells/knock' }),
    'dnd2014_light':                                new Item({ type: 'api', id: 'light', 
        name: 'Light', path: 'https://www.dnd5eapi.co/api/2014/spells/light' }),
    'dnd2014_levitate':                             new Item({ type: 'api', id: 'levitate', 
        name: 'Levitate', path: 'https://www.dnd5eapi.co/api/2014/spells/levitate' }),
    'dnd2014_magic_circle':                         new Item({ type: 'api', id: 'magic-circle', 
        name: 'Magic Circle', path: 'https://www.dnd5eapi.co/api/2014/spells/magic-circle' }),
    'dnd2014_moonbeam':                             new Item({ type: 'api', id: 'moonbeam', 
        name: 'Moonbeam', path: 'https://www.dnd5eapi.co/api/2014/spells/moonbeam' }),
    'dnd2014_passwall':                             new Item({ type: 'api', id: 'passwall', 
        name: 'Passwall', path: 'https://www.dnd5eapi.co/api/2014/spells/passwall' }),
    'dnd2014_regenerate':                           new Item({ type: 'api', id: 'regenerate', 
        name: 'Regenerate', path: 'https://www.dnd5eapi.co/api/2014/spells/regenerate' }),
    'dnd2014_resurrection':                         new Item({ type: 'api', id: 'resurrection', 
        name: 'Resurrection', path: 'https://www.dnd5eapi.co/api/2014/spells/resurrection' }),
    'dnd2014_sacred_flame':                         new Item({ type: 'api', id: 'sacred-flame', 
        name: 'Sacred Flame', path: 'https://www.dnd5eapi.co/api/2014/spells/sacred-flame' }),
    'dnd2014_shield':                               new Item({ type: 'api', id: 'shield', 
        name: 'Shield', path: 'https://www.dnd5eapi.co/api/2014/spells/shield' }),
    'dnd2014_sleep':                                new Item({ type: 'api', id: 'sleep', 
        name: 'Sleep', path: 'https://www.dnd5eapi.co/api/2014/spells/sleep' }),
    'dnd2014_telekinesis':                          new Item({ type: 'api', id: 'telekinesis', 
        name: 'Telekinesis', path: 'https://www.dnd5eapi.co/api/2014/spells/telekinesis' }),
    'dnd2014_teleport':                             new Item({ type: 'api', id: 'teleport', 
        name: 'Teleport', path: 'https://www.dnd5eapi.co/api/2014/spells/teleport' }),
    'dnd2014_vampiric_touch':                       new Item({ type: 'api', id: 'vampiric-touch', 
        name: 'Vampiric Touch', path: 'https://www.dnd5eapi.co/api/2014/spells/vampiric-touch' }),
    'dnd2014_wall_of_ice':                          new Item({ type: 'api', id: 'wall-of-ice', 
        name: 'Wall of Ice', path: 'https://www.dnd5eapi.co/api/2014/spells/wall-of-ice' }),
}

const ticketsData:any = {
    'drag_and_drop':        new Ticket({ id:'drag_and_drop', type: 'ticket', 
                name: 'Drag and Drop',
                description: 'Drag and drop slots to swap their contents around.',
                progress: 1,
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'inventories' }, { id: 'items' }, { id: 'UI' }],
                author: 'gmharper'
            }),

    'custom_props':        new Ticket({ id:'custom_props', type: 'ticket', 
                name: 'Custom Props Menu',
                description: 'The ability to select any props you like for any item from a custom props menu.',
                progress: 1,
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'items' }],
                author: 'gmharper'
            }),

    'api_endpoints':        new Ticket({ id:'api_endpoints', type: 'ticket', 
                name: 'Set Api endpoints',
                description: "Automatically create api items from an inventory api's endpoints.",
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'api' }],
                author: 'gmharper'
            }),

    'comments':        new Ticket({ id:'comments', type: 'ticket', 
                name: 'Comments',
                description: 'Create comment cards and the ability to comment on items, which the name of who commented and the date it was posted.',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'users' }, { id: 'items' }],
                progress: 1,
                author: 'gmharper'
            }),

    'history':        new Ticket({ id:'history', type: 'ticket', 
                name: 'History',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'inventories' }, { id: 'items' }],
                progress: 1,
                author: 'gmharper'
            }),

    'convert_item_to_json':        new Ticket({ id:'convert_item_to_json', type: 'ticket', 
                name: 'Convert Item to JSON',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'json'}, { id: 'items' }],
                author: 'gmharper'
            }),

    'download_item_as_json':        new Ticket({ id:'download_item_as_json', type: 'ticket', 
                name: 'Download Item as JSON',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'json'}, { id: 'items' }],
                author: 'gmharper'
            }),

    'download_inventory_as_csv':        new Ticket({ id:'download_inventory_as_csv', type: 'ticket', 
                name: 'Download Inventory as CSV',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'csv' }, { id: 'excel' }, { id: 'sql' }, { id: 'inventories' }],
                author: 'gmharper'
            }),

    'download_inventory_as_json':        new Ticket({ id:'download_inventory_as_json', type: 'ticket', 
                name: 'Download Inventory as JSON',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'json' }, { id: 'inventories' }],
                author: 'gmharper'
            }),

    'import_from_csv':        new Ticket({ id:'import_from_csv', type: 'ticket', 
                name: 'Import from CSV',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'csv' }, { id: 'excel' }, { id: 'sql' }],
                author: 'gmharper'
            }),

    'functions':        new Ticket({ id:'functions', type: 'ticket', 
                name: 'Functions text area?',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'javascript' }],
                author: 'gmharper'
            }),

    'react_components':        new Ticket({ id:'react_components', type: 'ticket', 
                name: 'React Components',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'react' }],
                author: 'gmharper'
            }),

    'html_components':        new Ticket({ id:'html_components', type: 'ticket', 
                name: 'HTML Components',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'html' }],
                author: 'gmharper'
            }),

    'user_profile':        new Ticket({ id:'user_profile', type: 'ticket', 
                name: 'User Profile page',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'users' }, { id: 'UI' }],
                author: 'gmharper'
            }),
            
    'calendar_inventory':        new Ticket({ id:'calendar_inventory', type: 'ticket',
                name: 'Calendar inventory',
                tags: [{ id: 'functionality' }, { id: 'inventories' }, { id: 'UI' }],
                author: 'gmharper'
            }),
            
    'routes':        new Ticket({ id:'routes', type: 'ticket', 
                name: 'Browser Router & Routes',
                description: 'Create routes for the profile and documentation pages',
                tags: [{ id: 'functionality' }, { id: 'mvp' }],
                author: 'gmharper'
            }),

    'documentation':        new Ticket({ id:'documentation', type: 'ticket', 
                name: 'documentation page',
                description: 'Add a comprehensive list of documentation for all the features of the app.',
                tags: [{ id: 'functionality' }, { id: 'accessibility' }],
                author: 'gmharper'
            }),

    'last_modified':        new Ticket({ id:'last_modified', type: 'ticket',
                name: 'Last Modified',
                description: 'Last Modified should be updated whenever a change is made to an inventory or item with the name of the person who made the change, \
                this change should then be added to the history array.',
                progress: 1,
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'inventories' }, { id: 'items' }],
                author: 'gmharper'
            }),

    'permissions_and_access':        new Ticket({ id:'permissions_and_access', type: 'ticket',
                name: 'Permissions & Access',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'security' }, { id: 'users' }, { id: 'inventories' }, { id: 'items' }],
                author: 'gmharper'
            }),

    'sharing':        new Ticket({ id:'sharing', type: 'ticket',
                name: 'Link and Sharing',
                description: 'Get a link to an inventory or item and share it with others.',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'accessibility' }, { id: 'users' }, { id: 'inventories' }, { id: 'items' }],
                author: 'gmharper'
            }),

    'create_new_inventory':        new Ticket({ id:'create_new_inventory', type: 'ticket', 
                name: 'Create new inventory menu',
                progress: 1,
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'inventories' }],
                author: 'gmharper'
            }),

    'fix_api_data':        new Ticket({ id:'fix_api_data', type: 'ticket', 
                name: 'Fix Api data',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'api' }],
                author: 'gmharper'
            }),
            
    'send_to_inventory':        new Ticket({ id:'send_to_inventory', type: 'ticket',
                name: 'Send to Inventory',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'inventories' }, { id: 'items' }],
                progress: 1,
                author: 'gmharper'
            }),

    'copy_and_paste':        new Ticket({ id:'copy_and_paste', type: 'ticket',
                name: 'Copy and Paste Slot contents',
                progress: 1,
                tags: [{ id: 'functionality' }, { id: 'items' }, { id: 'mvp' }],
                author: 'gmharper'
            }),

    'url_picker':        new Ticket({ id:'url_picker', type: 'ticket',
                name: 'URL Picker',
                tags: [{ id: 'functionality' }, { id: 'mvp' }],
                author: 'gmharper'
            }),

    'icon_url_picker':        new Ticket({ id:'icon_url_picker', type: 'ticket',
                name: 'Icon URL Picker',
                tags: [{ id: 'functionality' }, { id: 'mvp' }],
                author: 'gmharper'
            }),
            
    'tags':        new Ticket({ id:'tags', type: 'ticket', 
                name: 'Tags',
                progress: 1,
                tags: [{ id: 'functionality' }, { id: 'mvp' }],
                author: 'gmharper'
            }),

    'priority_and_progress':        new Ticket({ id:'priority_and_progress', type: 'ticket', 
                name: 'Priority & progress',
                progress: 1,
                tags: [{ id: 'functionality' }, { id: 'mvp'}, { id: 'productivity' }],
                author: 'gmharper'
            }),

    'add_collaborator':        new Ticket({ id:'add_collaborator', type: 'ticket', 
                name: 'Add Collaborator',
                tags: [{ id: 'functionality' }, { id: 'mvp'}, { id: 'users' }],
                author: 'gmharper'
            }),

    'slot_indicators':        new Ticket({ id:'slot_indicators', type: 'ticket', 
                name: 'Slot Indicators',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'UI' }, { id: 'user-friendliness' }],
                author: 'gmharper'
            }),

    'sidebar':        new Ticket({ id:'sidebar', type: 'ticket',
                name: 'Sidebar',
                progress: 1,
                tags: [{ id: 'functionality' }],
                author: 'gmharper'
            }),

    'quick_tasks':        new Ticket({ id:'quick_tasks', type: 'ticket',
                name: 'Quick Tasks',
                tags: [{ id: 'functionality' }, { id: 'productivity' }],
                author: 'gmharper'
            }),

    'github':        new Ticket({ id:'github', type: 'ticket', 
                name: 'Github compatibility',
                tags: [{ id: 'functionality' }, { id: 'productivity' }],
                author: 'gmharper'
            }),

    'automation':        new Ticket({ id:'automation', type: 'ticket', 
                name: 'Automation?',
                tags: [{ id: 'functionality' }, { id: 'productivity' }],
                author: 'gmharper'
            }),

    'alerts':        new Ticket({ id:'alerts', type: 'ticket', 
                name: 'Alerts',
                tags: [{ id: 'functionality' }, { id: 'productivity' }],
                author: 'gmharper'
            }),

    'close_item':        new Ticket({ id:'close_item', type: 'ticket',
                name: 'Close/Disabled Item',
                description: "The option to close or disable an item. Closing the item automatically disables it (it's properties can't be changed anymore)",
                tags: [{ id: 'functionality' }, { id: 'items' }],
                author: 'gmharper'
            }),

    'unique_ids':        new Ticket({ id:'unique_ids', type: 'ticket',
                name: 'Unique IDs',
                description: '',
                tags: [{ id: 'functionality' }, { id: 'mvp'}, { id: 'inventories' }, { id: 'items' }],
                author: 'gmharper'
            }),

    'authentication':        new Ticket({ id:'authentication', type: 'ticket',
                name: 'Authentication',
                description: '',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'users' }, { id: 'security' }],
                author: 'gmharper'
            }),

    'browse':        new Ticket({ id:'browse', type: 'ticket',
                name: 'Browse space',
                description: 'A place to browse inventories & items that have been submitted by other users.',
                tags: [{ id: 'functionality' }, { id: 'inventories' }, { id: 'items' }],
                author: 'gmharper'
            }),

    'sql_backend':      new Ticket({ id: 'sql_backend', type: 'ticket',
                name: 'SQL Backend',
                description: 'Change the backend to use SQL instead of firestore.',
                tags: [{ id: 'functionality' }, { id: 'mvp' }, { id: 'data management' }, { id: 'backend' }],
                author: 'gmharper'
    }),

    'create_new_item':      new Ticket({ id: 'create_new_item', type: 'ticket',
                name: 'Create new Item',
                description: 'Open a menu to automatically fill a slot with a new type of item. Option to create new item if the slot is empty.',
                progress: 1,
                tags: [{ id: 'functionality'}, { id: 'mvp' }, { id: 'items' }],
                author: 'gmharper'
    }),

    'mini_inventory':      new Ticket({ id: 'mini_inventory', type: 'ticket',
                name: 'Mini Inventory Indicators',
                description: 'A mini inventory popup that shows up when hovering over an inventory tab.',
                progress: 1,
                tags: [{ id: 'functionality' }, { id: 'inventories' }],
                author: 'gmharper'
    }),

    'cascading_menus':      new Ticket({ id: 'cascading_menus', type: 'ticket',
                name: 'Cascading Menus',
                description: 'Menus within menus!',
                progress: 2,
                tags: [{ id: 'functionality'}, { id: 'UI' }],
                author: 'gmharper'
    }),

    'inventory_sorting':    new Ticket({ id: 'inventory_sorting', type: 'ticket',
                name: 'Inventory Sorting (via SQL)',
                description: 'Sort inventories by item types',
                progress: 1,
                tags: [{ id: 'functionality' }, { id: 'inventories' }],
                author: 'gmharper'
    })
}

function get_all_items() {
    const allItems:Record<string, Item> = {}

    for (const key in moviesData) {
        allItems[key] = moviesData[key]
    }

    for (const key in dndSpellsData) {
        allItems[key] = dndSpellsData[key]
    }

    for (const key in ticketsData) {
        allItems[key] = ticketsData[key]
    }

    return allItems
}

const UserItems:Record<string, Item> = get_all_items()


// NEED TO CONVERT ITEMS TO BE SUITABLE FOR USE IN ZUSTAND STORE (because we can't store class instances)
interface StoredItem {
    id:string;
    name:string|null;
    type:string;
};

interface ItemPartial {
    name:string|null;
    type:string;
};

function convertItem(item:Item):StoredItem {
    const convertedItem = {
        ...item
    };

    return convertedItem;
};

const ConvertedItems:Map<string, StoredItem> = new Map(
    Object.entries(UserItems).map(([key, item]) => 
        [key, convertItem(item)]
    )
);

const ItemsPartial:Map<string, ItemPartial> = new Map(
    Object.entries(UserItems).map(([key, item]) =>
        [key, { name: item.name, type: item.type }]
    )
);


export {
    moviesData, dndSpellsData, ticketsData,
    ConvertedItems, ItemsPartial, 
    type StoredItem, type ItemPartial
};