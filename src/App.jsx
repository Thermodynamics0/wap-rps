import { useState } from 'react'

import './App.css'

function App() {

  let[user,setUser]= useState("")
  let[computer,setComputer]= useState("")
  let[result,setResult]= useState("")
  let[userScore,setUserScore]= useState(0)
  let[computerScore,setComputerScore]= useState(0)
  let[gamesPlayed,setGamesPlayed]= useState(0)
  let[streak,setStreak]= useState(0)

  let handleReset=()=>{
    setUser("")
    setComputer("")
    setResult("")
    setUserScore(0)
    setComputerScore(0)
    setGamesPlayed(0)
    setStreak(0)
  }

  let handleClick=(_userMove)=>()=>{
    let randomNumber = Math.random()
    let _computerMove=""
    if (randomNumber<0.34){
      _computerMove = "ROCK"
    }else if (randomNumber<0.67){
      _computerMove="PAPER"
    }else{
      _computerMove="SCISSOR"
    }

    if(_userMove==_computerMove){
      setResult("Draw!")
      setStreak(0)
    }else if(_userMove=="ROCK"&& _computerMove=="SCISSOR" || _userMove=="SCISSOR"&& _computerMove=="PAPER"|| _userMove=="PAPER" && _computerMove=="ROCK"){
      setResult("You Win!")
      setUserScore(userScore+1)
      setStreak(streak+1)
    }else{
      setResult("Computer Wins!")
      setComputerScore(computerScore+1)
      setStreak(0)
    }

    setComputer(_computerMove)
    setUser(_userMove)
    setGamesPlayed(gamesPlayed+1)
  }

  return(
    <div className="game-wrapper">
      <h1>Rock Paper Scissor</h1>

      <div className="scoreboard">
        <div className="score-card">
          <span className="score-label">You</span>
          <span className="score-num">{userScore}</span>
        </div>
        <span className="score-divider">VS</span>
        <div className="score-card">
          <span className="score-label">Computer</span>
          <span className="score-num">{computerScore}</span>
        </div>
      </div>

      <p className="games-played">Games Played: {gamesPlayed} &nbsp;|&nbsp; 🔥 Streak: {streak}</p>

      <div className="battle-area">
        <div className="move-card">
          <p className="move-label">Computer</p>
          <p className="move-name">{computer || "?"}</p>
        </div>
        <p className={`result-text ${result=="You Win!"?"win":result=="Draw!"?"draw":"lose"}`}>{result || "Make your move!"}</p>
        <div className="move-card">
          <p className="move-label">You</p>
          <p className="move-name">{user || "?"}</p>
        </div>
      </div>

      <div className="buttons">
        <button onClick={handleClick("ROCK")}>Rock</button>
        <button onClick={handleClick("PAPER")}>Paper</button>
        <button onClick={handleClick("SCISSOR")}>Scissor</button>
      </div>

      <button className="reset-btn" onClick={handleReset}>Reset</button>

    </div>
  )
  
}

export default App
