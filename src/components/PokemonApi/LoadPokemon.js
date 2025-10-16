import axios from 'axios';
import React from 'react';
import {useState,useEffect} from 'react';
import { Link } from 'react-router-dom';

const LoadPokemon = () => {

    const [allPokemon, setAllPokemon] = useState([])
    const [num, setNum] = useState(10)
    const [change, setChange] = useState(1)
    const [allElement, setAllElement] = useState ([])
    const [selectedElement, setselectedElement] = useState ("normal")

    useEffect(() =>{
        axios.get("https://pokeapi.co/api/v2/type/" + selectedElement)
        .then((response) =>{
            console.log(response.data.pokemon)
            setAllPokemon(response.data.pokemon)
            
        })
        .catch((error) =>{
            console.log(error)
        })

    }, [change])

    
    useEffect(() =>{
        axios.get("https://pokeapi.co/api/v2/type/" )
        .then((response) =>{
            console.log(response.data.results)
            setAllElement(response.data.results)
            
        })
        .catch((error) =>{
            console.log(error)
        })

    }, [change])

    const changeNum = (numx) => {
        setNum(numx)
    }


    return(
    <>
        <div>
            <Link to={"/jokes"}>Go to  Jokes API</Link>
        </div>

        
        <select onChange={(e) => {setselectedElement(e.target.value)}}>
            {allElement.map((element, index) => <option key={index}>{element.name}</option>)}
        </select>
        
        <h3>ENTER NUMBER OF POKEMONS:
            <input type='number' onChange={(e) => {changeNum(e.target.value)}} placeholder='Enter Number of Pokemons'/>
            <button onClick={() => {setChange(change+1)}}>LOAD</button>
        </h3>
        <ol>
            {allPokemon.map((element, index) => {
                return(
                    <li key={index}>
                        <Link to={"/pokemon/"+element.pokemon.name}>{element.pokemon.name}</Link>
                    </li>
                )
            })}
        </ol>
    </>
    )
    
}
export default LoadPokemon;