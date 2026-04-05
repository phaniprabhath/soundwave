import React from "react";

const MusicSection = ({ title, cover, songs, playSong }) => {

  if (!songs.length) return null;

  return (

    <section>

      <div style={{display:"flex",alignItems:"center",gap:"20px"}}>

        <img
          src={cover}
          alt=""
          style={{
            width:"180px",
            height:"100px",
            objectFit:"cover",
            borderRadius:"12px"
          }}
        />

        <h2>{title}</h2>

      </div>

      <div className="horizontal-scroll">

        {songs.map(song => (

          <div
            key={song._id}
            className="song-card"
            onClick={() => playSong(song)}
          >

            <img src={song.coverImage} alt="" />

            <h4>{song.title}</h4>
            <p>{song.artist}</p>

          </div>

        ))}

      </div>

    </section>

  );

};

export default MusicSection;