import axios from 'axios';
import React from 'react';
import {useState,useEffect} from 'react';
import { Link, useParams } from 'react-router-dom';


const ShowOne = () =>{

    const {pname} = useParams();

    const [thePokemon, setThePokemon] = useState({})

    useEffect(()=>{
        axios.get("https://pokeapi.co/api/v2/pokemon/"+pname)
        .then((response)=>{
            console.log(response.data)
            setThePokemon(response.data)
        })
        .catch((error)=>{
            console.log(error)
        })
    },[])

    return(
        <>
        <div>
            <Link to={"/pokemon"}>Go to  Pokemons</Link>
        </div>

        <h1>POKEDEX FOR {thePokemon.name}</h1>
        {thePokemon.sprites && <img src={thePokemon.sprites.front_shiny} alt={thePokemon.name} />}
        <h3>Height: {thePokemon.height}</h3>
        <h3>Weight: {thePokemon.weight}</h3>
        <h3>Abilities: {[thePokemon.abilities && thePokemon.abilities.map((ability)=>(
            <li key={ability.ability.name}>{ability.ability.name}</li>
        ))]}</h3>
        </>
    )
}

export default ShowOne