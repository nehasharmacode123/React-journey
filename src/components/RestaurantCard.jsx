import { useEffect } from "react";
import { CDN_URL } from "../../utils/contants";
import { useState } from "react";

const RestaurantCard = ({data}) => {
  const [cardDets, setcardDets] = useState(data[0]?.card?.card?.imageGridCards.info)

    console.log(cardDets)
    console.log(setcardDets);
    useEffect(()=>{
      setcardDets(data[0]?.card?.card?.imageGridCards.info)
    },[data])

    

 
 return (
  <div>
    {cardDets.map(()=>(<h1>Hello</h1>))}
  </div>
      );
};

export default RestaurantCard;