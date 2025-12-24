import axios from "axios";


const BASE_URL = "https://moviesapi.codingfront.dev/api/v1";


export const getMovies = (page = 1) =>
axios.get(`${BASE_URL}/movies?page=${page}`);


export const searchMovies = (name, page = 1) =>
axios.get(`${BASE_URL}/movies?q=${name}&page=${page}`);


export const getMovieDetail = (id) =>
axios.get(`${BASE_URL}/movies/${id}`);


export const getRelatedMovies = (id) =>
axios.get(`${BASE_URL}/movies/related/${id}`);


export const getGenres = () =>
axios.get(`${BASE_URL}/genres`);


export const getGenreMovies = (genre, page = 1) =>
axios.get(`${BASE_URL}/genres/${genre}/movies?page=${page}`);