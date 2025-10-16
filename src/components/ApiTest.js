import axios from 'axios';
import React from 'react';
import {useState,useEffect} from 'react';
import { Link } from 'react-router-dom';

const ApiTest = () =>{
    const [jokes,setJokes] = useState([])
    //Use state re-render everytime na may changes
    const [change,setChange] = useState(1);
    const [category,setCategory] = useState("Any");
    const [numOfJokes,setNumOfJokes] = useState (1);
    useEffect(() => {
    axios.get("https://v2.jokeapi.dev/joke/" + category + "?amount=" + numOfJokes)
    .then((response) =>{

        if(response.data.jokes){
            const jokesArray = response.data.jokes.map(jokeObj =>{
                return jokeObj.type === "single" ? jokeObj.joke
                : jokeObj.setup + ", " + jokeObj.delivery;
            })
            setJokes(jokesArray);
        }else{
            if(response.data.type === "single"){
                setJokes([response.data.joke])
            }else{
                setJokes([response.data.setup + ", " + response.data.delivery])
            }
        }

        
    })
    .catch((error) => {
        console.log(error)
    })
  
    },[change]) // no changes so one time lang po mageexecute
    const changeJoke = () =>{
        setChange(change +1)
    }
    return (
        <>
        <div>
            <Link to={"/pokemon"}>Go to  POKEMON</Link>
        </div>
        <h1>JOKE:</h1> {jokes.length > 0 ?
        <ol>
            {jokes.map((joke, index) =>(
                <li key={index}>{joke}</li>
            ))}
        </ol>
        :(
            <h3>No Jokes</h3>
        )
        }
        <h3>ENTER CATEGORY: 
            <input type = 'text' onChange= {(e) =>{setCategory(e.target.value)}} placeholder='Enter Category'/>
        </h3>
        <h3>ENTER NUMBER OF JOKES: 
            <input type = 'text' onChange= {(e) =>{setNumOfJokes(Number(e.target.value))}} placeholder='Enter Counter'/>
        </h3>
        <button onClick={() =>{changeJoke()}}> GIVE ME A JOKE</button>
        </>
    )
}

export default ApiTest;