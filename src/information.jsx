import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import './information.css'
  
function Information() {
    const [steps, setSteps] = useState([]);
    const [ingredients, setIngredients] = useState([]);
    const [output, setOutput] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        async function details() {
            try {
              const response = await fetch(`https://api.spoonacular.com/recipes/${id}/information?apiKey=bbaf706fb0b84d58b8d434a46217c5fd`);
                const final = await response.json();
                const result1 = final.analyzedInstructions[0].steps;
                console.log(final);
                setOutput(final);
                const result2 = final.extendedIngredients;
                setSteps(result1);
                setIngredients(result2);

            } catch (error) {
              console.error('Error fetching data:', error);
            }
        }
        details();
    }, [])
    
    let counts=0,countm=0,counth=0,countms=0;
        let interval;

      function increase(){
        document.getElementById("hour").textContent=counth;
        document.getElementById("min").textContent=countm;
        document.getElementById("sec").textContent=counts;
        document.getElementById("millsec").textContent=countms;
        countms++;
        if(countms==100){
            countms=0;
            counts++;
        }
        if(counts==60){
            counts=0;
            countm++;
        }
        if(countm==60){
            countm=0;
            counth++;
        }
    }
    function reset() {
        counth = countm = counts = countms = 0;
        document.getElementById("hour").textContent=counth;
        document.getElementById("min").textContent=countm;
        document.getElementById("sec").textContent=counts;
        document.getElementById("millsec").textContent=countms;
        clearInterval(interval);
        document.getElementById("start-pause").textContent = "▶";
        
    }
      const start=(e)=>{
          if(e.target.textContent=="▶")
         { 
            interval=setInterval(increase,10);
            e.target.textContent="⏸";
        }
          else
          {
            e.target.textContent="▶";
            clearInterval(interval);          
          }
      }

    return (
        <>
            <div className="details-outer-div">
                {output&&<h2 className="heading">{output.title}</h2>}
                {output && <img src={output.image} alt={output.title} />}
                <h2 className="h2-ingredients">--Ingredients--</h2>
                <div className="ingr-watch">
                    <div className="ingredients">
                <ol>
                    {
                        ingredients.map((item, index) => {
                          
                            return (
                                <li key={index}>
                                    <p>{item.original}</p>
                              </li>  
                            );
                      })
                    }
                </ol>
                    </div>
                    <div className="stop-watch">
                    <div className="time">
                        <p id="hour">00</p><p id="min">00</p><p id="sec">00</p><p id="millsec">00</p>
                        </div>
                    <div className='btn-div'>
                    <button
                            id='start-pause'
                            onClick={start}
                        >▶</button>
                        <button onClick={reset}>↺</button>
                        </div>
                </div>
                </div>
                <h3>***Use stopwatch for precision***</h3>
                <div className="instructions">
                    <h2 className="h2-instruction">--Instructions--</h2>
                <ol>
                    {
                        steps.map((item, index) => {

                            return (
                                <li key={index}>
                                    <p>{item.step}</p>
                                </li>
                            );
                        })
                    }
                </ol>
                </div>
                <div className="foot">
                    <p>"Perfection isn’t the goal, satisfaction is."</p>
             </div>
                
            </div>
        </>
    );
}

export default Information;