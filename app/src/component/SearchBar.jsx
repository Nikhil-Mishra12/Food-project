import React from 'react'
import styled from 'styled-components'
import { BASE_URL } from '../App'
import { Button } from '../App'

export default function SearchBar({data}) {
  return (
<Foodcontainer>
      <FoodCard>
        {
            data?.map(({name,image,text,price})=>
                (
                    
                <div className="card " key={name}>
                    <div className="image">
                        <img src={BASE_URL+image} alt="" />
                    </div>
                    <div className="text">
                      <div className="name">
                    <h3>{name}</h3>
                   <p>{text}</p>
                      </div>
                  <div className="btn">
                    <Button>${price.toFixed(2)}</Button>
                   </div>
                   
                    </div>
                    
                </div>
                
            )
            )}
      </FoodCard>
     </Foodcontainer>
  )
}

const Foodcontainer=styled.section`
flex:1;
background-image:url("./bg.png");
background-size:cover;
background-repeat:no-repeat;
background-position:center;
overflow-y:auto;
`
const FoodCard=styled.div`
display:flex;
flex-wrap:wrap;
row-gap:32px;
column-gap:20px;
justify-content:center;
align-items:center;
padding-top:30px;
.card{
width:340px;
height:167px;
display:flex;
border-image-source:radial-gradient(
80.69% 208.78%at 100.28%112.58%,
#eabfff 0%,
rgba(135,38,183,0)100%
)
radial-gradient(
80.38% 222.5% at -13.75% -12.36%,
#98f9ff 0%,
rgba(255,255,0)100%)

border:0.66px solid;
background:url(.png),
radial-gradient(90.16% 143.01% at 15.32% 21.04%,
rgba(165,239,255,0.2)0%,
rgba(110,191,244,0.0447917)77.08%
rgba(70,144,213,0))
background-blend-mode:overlay,normal;
backdrop-filter:blur(13.1842px);
border-radius:20px;
paddin:8px;

.text{
display:flex;
flex-direction:column;
justify-content:space-between;
align-items:end;

}
}

`
