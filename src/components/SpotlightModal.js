import React, { useRef } from 'react'
import bloom from '../assets/events/new/bloom.png'

const SpotlightModal = ({onClose}) => {

    const modalRef = useRef();

    const closeModal=(e)=>{
        if(modalRef.current === e.target){
            onClose();
        }
    }

  return (
    <div ref={modalRef} onClick={closeModal} className='SpotlightModal'>
        <div className='modalBloomDiv'>
            <div className='spotlightHead'>Spotlight</div>
            <button onClick={onClose} className='modalCloseBtn'>X</button>
            <div className='modalBloom'>
                <a href='https://bit.ly/4ac25AV' target='_blank' rel='noopener noreferrer'>
                    <img src={bloom} className='bloomPoster' alt='Spotlight event poster'/>
                </a>
            </div>
        </div>
    </div>
  )
}

export default SpotlightModal
