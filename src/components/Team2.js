import React, { useState, useRef } from 'react'
import { motion } from "framer-motion";
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import comunityLead2 from '../assets/New team/Comunity Lead 2.jpeg';
import comunityLead from '../assets/New team/Comunity Lead.jpeg';
import genSec from '../assets/New team/Gen Sec.jpeg';
import jointSecJpeg from '../assets/New team/Joint Sec.jpeg';
import jointSecJpg from '../assets/New team/Joint Sec.jpg';
import president from '../assets/New team/President.jpeg';
import treasurer from '../assets/New team/Treasurer.jpeg';
import vicePresident from '../assets/New team/Vice President.jpg';


const Team2 = ({ team_ref }) => {

  const teamMembers1 = [
  president,
  vicePresident,
  genSec,
  jointSecJpeg,
  jointSecJpg,
  treasurer,
  comunityLead,
  comunityLead2
];

const teamMembers2 = [
  vicePresident,
  jointSecJpg,
  genSec,
  president,
  treasurer,
  comunityLead,
  comunityLead2,
  jointSecJpeg
];

  const [teamMembers, setTeamMembers] = useState('2025')



  var settings = {
    className: "center",
    centerMode: true,
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    initialSlide: 0,
    arrows: false,
    focusOnSelect: true,
    swipeToSlide: true,
    centerPadding: "160px",
    // responsive:[
    //   {
    //     breakpoint: '800px',
    //     settings: {initialSlide: 0,
    //       slidesToShow: 3,
    //       infinite: false
    //     }
    //   }
    // ],
    // responsive :[
    //   {
    //     breakpoint: '600px',
    //     settings: {initialSlide: 0,
    //     slidesToShow: 2,
    //     infinite: false,
    //     centerPadding:"50px",
    //     }
    //   }
    // ],
    responsive: [
      {
        breakpoint: '770px',
        settings: {
          initialSlide: 0,
          slidesToShow: 1,
          infinite: false,
          centerPadding: "50px",
        }
      },
      // {
      //   breakpoint: '700px',
      //   settings: {
      //     initialSlide: 0,
      //     slidesToShow: 2,
      //     infinite: false,
      //     centerPadding:"50px",
      //   }
      // },

      // {
      //   breakpoint: '800px',
      //   settings: {
      //     initialSlide: 0,
      //     slidesToShow: 3,
      //     infinite: false,
      //     centerPadding:"100px",

      //   }
      // }
    ],
  };



  const arrowRef = useRef(null);

  // console.log(arrowRef.current)

  return (
    <div className='teamContainer' ref={team_ref}>
      <div className='Team2'>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          {/* Centered Heading */}
          <div className='teamHeading'>Meet the Team</div>

          {/* Right-aligned Button */}
            <button className='teamswitchbtn' onClick={() => setTeamMembers(teamMembers === '2025' ? '2024' : '2025')}>
              {teamMembers === '2025' ? '2024-25' : '2023-24'}
            </button>
        </div>


        <div className='SliderContainer'>
          <Slider ref={arrowRef} {...settings}>

            {teamMembers === '2025' && teamMembers1?.map((member, index) => (
              <motion.div className='teamMember' key={index}>
                <img src={member} alt={`Team member ${index + 1} (2025)`}/>
              </motion.div>
            ))}

            {teamMembers === '2024' && teamMembers2?.map((member, index) => (
              <motion.div className='teamMember' key={index}>
                <img src={member} alt={`Team member ${index + 1} (2024)`}/>
              </motion.div>
            ))}

            {/* <div  className='teamMember full'>
                  <img src={groupphoto}/>
                </div> */}
            {/* <div  className='teamMember_dummy'></div>
                <div  className='teamMember_dummy'></div>
                <div  className='teamMember_dummy'></div>
                <div  className='teamMember_dummy'></div>
                <div  className='teamMember_dummy'></div> */}
            {/* <div  className='teamMember_dummy'></div> */}


          </Slider>
          <button
            onClick={() => arrowRef.current.slickPrev()}
            className='back'><IoIosArrowBack /></button>
          <button
            onClick={() => arrowRef.current.slickNext()}
            className='next'><IoIosArrowForward /></button>

          {/* </Container> */}
        </div>
      </div>
    </div>
  )
}

export default Team2;
