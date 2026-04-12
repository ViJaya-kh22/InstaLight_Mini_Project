import { House, PlusSquare, User } from "lucide-react"
import { Link } from 'react-router-dom'
import { useState } from 'react'

const Navbar = () => {

    const menuItems = [
        {path : "/feed" , icon : House },
        {path : "/create-post" , icon : PlusSquare},
        {path : "/profile" , icon : User},
    ];

    const [isActive,setActive]=useState(0);



  return (
    <div className= "h-20 w-full flex justify-around items-center fixed bottom-0 bg-white z-0">
      {
        menuItems.map((item,index)=>
      { 
        const Icon = item.icon
        const active = isActive === index
      return  ( 
         <Link
          to={item.path}
          key={index}
          onClick={()=>setActive(index)}
          >
          <Icon
           size={30}
           className={active ? "fill-zinc-800 text-white " : ""}
          />
         </Link>
        )
    }
    )
      }
    </div>
  )
}

export default Navbar


