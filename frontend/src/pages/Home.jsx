import React, { useState, useEffect, useRef, useCallback } from "react";
import { songsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";
import "../styles/Home.css";

const HomePage = () => {

  const { user, logout } = useAuth();

  const [songs, setSongs] = useState([]);
  const [filteredSongs, setFilteredSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentSong, setCurrentSong] = useState(null);
  const [search, setSearch] = useState("");

  const audioRef = useRef(null);



  /* FETCH SONGS */

  const fetchSongs = useCallback(async () => {

    try {

      const res = await songsAPI.getAll();

      setSongs(res.data.songs || []);
      setFilteredSongs(res.data.songs || []);

    } catch {

      setSongs([]);
      setFilteredSongs([]);

    } finally {

      setLoading(false);

    }

  }, []);



  useEffect(() => {

    fetchSongs();

  }, [fetchSongs]);



  /* SEARCH */

  useEffect(() => {

    const result = songs.filter(song =>

      song.title.toLowerCase().includes(search.toLowerCase()) ||

      song.artist.toLowerCase().includes(search.toLowerCase())

    );

    setFilteredSongs(result);

  }, [search, songs]);



  /* PLAYER */

  const playSong = (song) => {

    setCurrentSong(song);

  };



  useEffect(() => {

    if (currentSong && audioRef.current) {

      audioRef.current.load();
      audioRef.current.play();

    }

  }, [currentSong]);



  /* FIXED COVER FUNCTION */

  const getCover = (song) => {

    if (!song.coverImage) {

      return "https://via.placeholder.com/300x300?text=Music";

    }

    // external cover from iTunes API
    if (song.coverImage.startsWith("http")) {

      return song.coverImage;

    }

    // local uploaded cover
    return `http://localhost:5000${song.coverImage}`;

  };



  /* GROUPING */

  const featured = songs.slice(0, 6);

  const bollywood = songs.filter(s => s.genre === "Bollywood");

  const party = songs.filter(s => s.mood === "party");

  const romantic = songs.filter(s => s.mood === "romantic");

  const sad = songs.filter(s => s.mood === "sad");



  /* ROW COMPONENT */

  const Row = ({ title, list }) => (

    list.length > 0 && (

      <section>

        <h2>{title}</h2>

        <div className="row-scroll">

          {list.map(song => (

            <div
              key={song._id}
              className="song-card"
              onClick={() => playSong(song)}
            >

              <img
                src={getCover(song)}
                alt={song.title}
              />

              <h4>{song.title}</h4>

              <p>{song.artist}</p>

            </div>

          ))}

        </div>

      </section>

    )

  );



  return (

    <div className="home">

      {/* NAVBAR */}

      <div className="navbar">

        <h2>SoundWave</h2>

        <div>

          {user?.name}

          <button>Playlists</button>

          <button>Rooms</button>

          <button>Dashboard</button>

          <button onClick={logout}>Logout</button>

        </div>

      </div>



      {/* SEARCH */}

      <div className="search-box">

        <input

          placeholder="Search songs or artists..."

          value={search}

          onChange={(e)=>setSearch(e.target.value)}

        />

      </div>



      {loading ? (

        <Loading/>

      ) : (

        <>

          <Row title="🔥 Featured this week" list={featured}/>

          <Row title="🎬 Bollywood Hits" list={bollywood}/>

          <Row title="🎉 Party Songs" list={party}/>

          <Row title="❤️ Romantic Songs" list={romantic}/>

          <Row title="😢 Sad Songs" list={sad}/>



          {search && (

            <section>

              <h2>Search Results</h2>

              <div className="grid">

                {filteredSongs.map(song => (

                  <div
                    key={song._id}
                    className="song-card"
                    onClick={()=>playSong(song)}
                  >

                    <img
                      src={getCover(song)}
                      alt={song.title}
                    />

                    <h4>{song.title}</h4>

                    <p>{song.artist}</p>

                  </div>

                ))}

              </div>

            </section>

          )}

        </>

      )}



      {/* PLAYER */}

      {currentSong && (

        <div className="player">

          <img

            src={getCover(currentSong)}

            alt={currentSong.title}

          />

          <div>

            <h4>{currentSong.title}</h4>

            <p>{currentSong.artist}</p>

          </div>



          <audio

            ref={audioRef}

            controls

            src={`http://localhost:5000${currentSong.audioUrl}`}

          />

        </div>

      )}

    </div>

  );

};

export default HomePage;