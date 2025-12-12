import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='container mx-auto h-full overflow-x-auto p-6 flex flex-nowrap gap-14'>
        {props.users.map((elem,idx)=>{
            return (
                <RightCard key={idx} id={idx} img={elem.img} intro={elem.intro} tag={elem.tag} color={elem.color} />
            )
        })}
    </div>
  )
}

export default RightContent