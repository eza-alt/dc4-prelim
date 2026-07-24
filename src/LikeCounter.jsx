import {useState} from 'react'

function LikeCounter(){

  const[count, setCount] = useState(0);

  const increment = () => setCount(count +1);
  const decrement = () => setCount(count -1);
 
  const reset = () => setCount(0);

return (

<div>
      <p>Likes:{count}</p>
      <button onClick={increment}>Like</button>
      <button onClick={decrement}>Unlike</button>

      <button onClick={reset}>Reset</button>
    

    
    </div>

)

}

export default LikeCounter