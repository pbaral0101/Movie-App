import Movie from '../models/movieModel.js';



export const postMovies =  async (req, res) => {
try {
    const movie = await Movie.create (req.body);
    res.status(201).json ({ message :" movie created successfully",data:movie});

    
} catch (error) {
    console.log(error);  
}
};



export const getAllMovies = async (req, res) => {

    try {
        const movies = await Movie.find();
        res.status(200).json({ message: 'Get all movies', data: movies });
    } catch (error) {
        console.log(error);
    }
};

export const getMovieById = async (req, res) => {
    try{
        const movie= await Movie.findById(req.params.id);
        if(!movie){
            res.status(404).json({message:"movie not found"});
        }
        res.status(200).json({message:"movie found",data:movie});
    } catch(error){
        console.log(error);
    }
};


export const deleteMovie = async (req, res) => {
    try{
        const movie= await Movie.findByIdAndDelete({_id:req.params.id});
        if(!movie){
            res.status(404).json({message:"movie not found"});
        }
        res.status(200).json({message:"movie deleted"});
    } catch(error){
        console.log(error);
    }
};


export const updateMovie = async (req, res) => {
    try {
        const movie = await Movie.findById (req.params.id);
        if(!movie){
            return res.status(404).json({message:"movie not found"});
        }
    } catch (error) {
        const allowedUpdates = ['title', 'director', 'releaseYear', 'genre'];
        const updates = Object.keys(req.body);
        const isValidOperation = updates.every((update) => allowedUpdates.includes(update));
        if (!isValidOperation) {
            return res.status(400).json({ message: 'Invalid updates!' });
        }
        
        
    }
    try {
        const updatedMovie = await Movie.findByIdAndUpdate(
            req.params.id, 
            { $set: req.body },
            { new: true, runValidators: true }
        );
        res.status(200).json({ message: 'Movie updated successfully', data: updatedMovie });
    } catch (error) {
        console.log(error);     
    }

};          