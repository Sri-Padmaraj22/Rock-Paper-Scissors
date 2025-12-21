const Result={
        Win:0,
        Lose:0,
        Tie:0
    };
    console.log("Hello");
    function computerMove()
    {
      var move=Math.random();
      if(move>=0 && move<=(1/3))
      return 'Rock';
      if(move>(1/3) && move<=(2/3))
      return 'Paper';
      if(move>(2/3) && move<=1)
      return 'Scissors';
    }
    
    function playgame(move)
    {
      let printResult='';
      const computermove=computerMove();
      console.log(`Computer played ${computermove}`);
      if(move==='Rock')
    {
      if(computermove==='Rock')
      {
        Result.Tie+=1;
        printResult='You Tied';
      }
      else if(computermove==='Scissors')
      {
        Result.Win+=1;
        printResult='You Won';
      }
      else 
      {
        Result.Lose+=1;
        printResult='You Lost';
      }
    }

    else if(move==='Scissors')
    {
      if(computermove=='Rock')
     {
        Result.Lose+=1;
        printResult='You Lost';
     }
      else if(computermove==='Scissors')
      {
        Result.Tie+=1;
        printResult='You Tied';
      }
      else 
      {
        Result.Win+=1;
        printResult='You Won';
      }
    }
    else if(move==='Paper')
    {
      if(computermove==='Rock')
      {
        Result.Win+=1;
        printResult='You Won';
      }
      else if(computermove==='Scissors')
      {
        Result.Lose+=1;
        printResult='You Lost';
      }
      else 
      {
        Result.Tie+=1;
        printResult='You Tied';
      }
    }
    document.querySelector('.js-result').innerHTML=printResult;
    document.querySelector('.js-moves').innerHTML=`You 
    <img src="styles/${move}.png" class="move-icon"  alt="">
    <img src="styles/${computermove}.png" class="move-icon"  alt="">
    Computer`;
    const displayElement= document.querySelector('.js-score')
    displayElement.innerHTML=`Win:${Result.Win} Lose:${Result.Lose} Tie:${Result.Tie}`;
    }
    
    function Reset()
    {
      Result.Win=0;
      Result.Lose=0;
      Result.Tie=0;
      const displayElement= document.querySelector('.js-score')
      displayElement.innerHTML=`Win:${Result.Win} Lose:${Result.Lose} Tie:${Result.Tie}`;
      document.querySelector('.js-result').innerHTML='';
      document.querySelector('.js-moves').innerHTML='';
    }
    let isAutoPlaying=false;
    let intervalID;
    function autoGame()
    {
      if(!isAutoPlaying)
      {
        intervalID=setInterval(() =>
        {
          const move=computerMove();
          playgame(move);
        },1000);
        isAutoPlaying=true;
      }
      else
      {
        clearInterval(intervalID);
        isAutoPlaying=false;
      }
    
    }
    
    document.querySelector('.js-rock-button').addEventListener('click', ()=>{
      playgame('Rock');
    })

    document.querySelector('.js-paper-button').addEventListener('click', ()=>{
      playgame('Paper');
    })

    document.querySelector('.js-scissors-button').addEventListener('click', ()=>{
      playgame('Scissors');
    })

    document.body.addEventListener('keydown',(event)=>{
      if(event.key==='r')
        playgame('Rock');
      else if(event.key==='p')
        playgame('Paper');
      else if(event.key==='s')
        playgame('Scissors');
    });

    