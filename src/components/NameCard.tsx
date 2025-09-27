
import { PropsWithChildren, useState } from 'react'
import styles from '../styles/NameCard.module.css'

export type NameCardProps = PropsWithChildren<{
 
    img: string,
    name:string,

} >

  


export const NameCard = ({ img,name,children }:NameCardProps) => {

    const [called, setCalled] = useState<boolean>(false);

    console.log("Komponens állapota called",name, called)

    const handleClick = () => setCalled(!called);
    return <div className={`${styles.container} ${called&&styles.called}`} onClick={handleClick}>
        {called}
    <img src={img}/>
    <span>{name}</span>
    {children}
    
    
</div>
}