// imports
import express, { application } from "express";
import cors from "cors";
import {db} from "./dbConnection.js"

//start express 
const app = express();

//configure express & cors

app.use(express.json());
app.use(cors());

//set up port
const PORT = 8080;
app.listen(PORT, ()=>{
    console.log(`Server is running at PORT ${PORT}`)
})

//set up root route 
app.get("/", (req, res)=>{
    res.send("Welcome!")
})


//TODO: get the full data of all songs in database
app.get("/songs", async (req, res)=>{
    const data = await db.query('SELECT src, title, artist, genre, playlist_id FROM songs');
    res.json(data.rows)
})

//TODO: get the full details of all playlists in database
app.get("/playlists", async (req, res)=>{
    const data = await db.query(`SELECT playlist_name FROM playlists`);
    res.json(data.rows)
})

//TODO: add a song to the database

app.post("/add-song", (req, res)=>{
    const songData = req.body;
    const query = db.query(`INSERT INTO songs (src, title, artist, genre, playlist_id) 
VALUES ($1, $2, $3, $4, $5);`, [
    songData.src,
    songData.title,
    songData.artist,
    songData.genre,
    songData.playlist_id,
]);
})

app.post("/add-playlist", (req, res)=>{
    const playlistData = req.body;
    const query = db.query(`INSERT INTO playlists (playlist_name) VALUES
($1);`,[
    playlistData.playlist_name
])
})

