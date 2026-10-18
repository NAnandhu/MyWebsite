import React from 'react'
import {motion} from "framer-motion"

const PageMotion = ({children,className=''}) => {
  return (
    <>
<motion.div
initial={{opacity:0,scale:0.98,y:30}}
whileInView={{opacity:1,y:0,scale:1}}
viewport={{once:false,amount:0.2}}
// animate={{opacity:1,scale:1,y:20}}
transition={{duration:0.8,ease:"ease-out"}}
className={className}
>
{children}
</motion.div>

    </>
  )
}

export default PageMotion