import React,{useState} from 'react'
import styles from "../Styles/UseState.module.css";

export default function Exemple2(){
    const[weather,setweather]=useState('soleil')

    const toggleWeather = () =>{
        setweather((prev)=>(prev === 'soleil' ? 'Pluie' : 'Soleil'))
    }
    return(
        <div>
            <h1>Méteo actuelle :{weather}</h1>
            <button className={styles.btnStyle} on Click={toggleWeather}>
                changer la méteo
            </button>
        </div>
    )
}