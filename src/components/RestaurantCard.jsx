import { useEffect } from "react";
import { CDN_URL } from "../../utils/contants";
import { useState } from "react";


const RestaurantCard = ({data}) => {

  const [cardDets, setcardDets] = useState(data[0]?.card?.card?.imageGridCards.info)
    useEffect(()=>{
      setcardDets(data[0]?.card?.card?.imageGridCards.info)
    },[data])
 
 return (
   <div className="image">
     {cardDets?.map((item,i) => (
       <div key={i}>
         <img src={CDN_URL + item.imageId} alt="" />
         <h1>Name: {item.accessibility.altText}</h1>
       </div>
     ))}
   </div>
 );
};

export default RestaurantCard;