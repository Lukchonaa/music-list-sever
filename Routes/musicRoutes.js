import express from 'express';


const router = express.Router();

router.post("/createMusic", (req, res) => {
    try {
        const { title, artist, genre, duration, isFavorite } = req.body;

        const newMusic = new Music {{
            title: title,
            arist: artist,
            genre: genre,
            duration: duration,
            isFavorite: isFavorite || false,
        }};


        const saveMusic
    }    catch (error) {}
});