import { useState } from "react";
import { Container } from "./Container";
import { NameCard, NameCardProps } from "./NameCard"

type NameCardListProps ={
    array: NameCardProps[]
}

export const users: NameCardProps[]=[
    {
        img: "https://randomuser.me/api/portraits/men/21.jpg",
        name: "Nagy Péter",
        // description:"3 éve foglalkozom Typescripttel, emellett git-et használok project munkákhoz",
        // skills:"Typescirpt,Github,Java"
        children:<>
        <p>Leírás1</p>
        <p>Készségek 1</p>
        </>
    },
    {
        img: "https://randomuser.me/api/portraits/women/21.jpg",
        name: "Kiss Ilona",
 
    children:<>
    <p>Leírás2</p>
    <p>Készségek2</p>
    </>
    }
];


export const NameCardList = ({array}:NameCardListProps) => {

  


    return <Container>
        {array.map(({name,...rest})=> 
        <NameCard {...rest} key={name} name={name} />
            
        
       )}
    </Container>

}