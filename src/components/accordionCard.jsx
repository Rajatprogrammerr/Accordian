import React from 'react'
import { useState } from 'react'


const accordionCard = ({ id, title, content, isActive, onToggle }) => {



    return (
        <>
            <div className='card'>
                <div className='main'>
                    <div>

                        {title}
                    </div>
                    <button onClick={() => onToggle(id)}>
                        {isActive ? "⬆️" : "⬇️"}
                    </button>

                </div>
                {isActive && (
                    <div className='content'>

                        {content}
                    </div>
                )}

            </div>
        </>
    )
}

export default accordionCard
