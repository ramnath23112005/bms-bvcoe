import React from 'react'
import card1 from '../assets/wall/Aparna Ji.png'
import card2 from '../assets/wall/Cheshta Ji.png'
import card3 from '../assets/wall/Khushi Ji.png'
import card6 from '../assets/wall/card6.png'

const Wall = () => {

  return (
    <div className='Wall'>
        <div className='wallTextDiv'>
            <div className='wallText' 
            style={{animation: 'scale-in linear forwards', animationTimeline: 'view()', animationRangeStart:'cover', animationRangeEnd:'contain'}}
            >
                Community Wall
            </div>
            {/* <div className='wallCardsDiv'> */}
                    
                    {/* <div className='wallCards six'  style={{animation: 'slide-in-six 0.5s forwards', animationTimeline: 'view()', animationRangeStart:'cover', animationRangeEnd:'contain'}}>
                    <img src={card6}/>

                    </div> */}

                    <div className='wallCards un' style={{animation: 'slide-in-un 0.5s forwards', animationTimeline: 'view()', animationRangeStart:'cover', animationRangeEnd:'contain'}}>
                      <img src={card1} alt='Community wall card 1'/>
                      {/* <div className='wallCardsContent'>
                        <img src={}/>
                        <div className='cardName'>Mayank</div>
                      </div> */}
                    </div>
                    <div className='wallCards deux'  style={{animation: 'slide-in-deux 0.5s forwards', animationTimeline: 'view()', animationRangeStart:'cover', animationRangeEnd:'contain'}}>
                      <img src={card2} alt='Community wall card 2'/>
                    </div>
                    <div className='wallCards trois'  style={{animation: 'slide-in-trois 0.5s forwards', animationTimeline: 'view()', animationRangeStart:'cover', animationRangeEnd:'contain'}}>
                    <img src={card3} alt='Community wall card 3'/>

                    </div>
            </div>
        {/* </div> */}

        <div className='wallTextDiv_mobile'>
            <div className='wallText' 
            style={{animation: 'scale-in linear forwards', animationTimeline: 'view()', animationRangeStart:'cover', animationRangeEnd:'contain'}}
            >
                Community Wall
            </div>
            <div className='wallCardsDiv'>
                    <div className='wallCards six'  style={{animation: 'slide-in-six 0.5s forwards', animationTimeline: 'view()', animationRangeStart:'cover', animationRangeEnd:'contain'}}>
                    <img src={card1} alt='Community wall card 1'/>

                    </div>
                    <div className='wallCards un' style={{animation: 'slide-in-un 0.5s forwards', animationTimeline: 'view()', animationRangeStart:'cover', animationRangeEnd:'contain'}}>
                      <img src={card2} alt='Community wall card 2'/>
                      {/* <div className='wallCardsContent'>
                        <img src={}/>
                        <div className='cardName'>Mayank</div>
                      </div> */}
                    </div>
                    <div className='wallCards deux'  style={{animation: 'slide-in-deux 0.5s forwards', animationTimeline: 'view()', animationRangeStart:'cover', animationRangeEnd:'contain'}}>
                      <img src={card3} alt='Community wall card 3'/>
                    </div>
                    <div className='wallCards trois'  style={{animation: 'slide-in-trois 0.5s forwards', animationTimeline: 'view()', animationRangeStart:'cover', animationRangeEnd:'contain'}}>
                    <img src={card6} alt='Community wall card 4'/>

                    </div>
            </div>
            </div>
    </div>
  )
}

export default Wall
