import axios from 'axios';
import React from 'react';
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import LoadPokemon from './PokemonApi/LoadPokemon';
import ApiTest from './ApiTest';
import ShowOne from './PokemonApi/ShowOne';
import Home from './frames/home';
import Product from './frames/product';
import About from './frames/about';
import Contact from './frames/contact';

const AppController = () => {


    return(
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/pokemon" element={<LoadPokemon/>}/>
                    <Route path="/pokemon/:pname" element={<ShowOne/>}/>
                    <Route path="/jokes" element={<ApiTest/>}/>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/product" element={<Product/>}/>
                    <Route path="/about" element={<About/>}/>
                    <Route path="/contact" element={<Contact/>}/>

                </Routes>
            </BrowserRouter>
        </>
    )
}

export default AppController