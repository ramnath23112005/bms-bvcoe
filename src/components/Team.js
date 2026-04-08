import React from 'react'
import { motion } from "framer-motion";

// Import all team member images
import diya from '../assets/team/diya.png';
import harshika from '../assets/team/harshika.png';
import kashvi from '../assets/team/kashvi.png';
import mansha from '../assets/team/mansha.png';
import Mayank from '../assets/team/Mayank.png';
import mukul from '../assets/team/mukul.png';
import nirbhay from '../assets/team/nirbhay.png';
import prachi from '../assets/team/prachi.png';
import ridhi from '../assets/team/ridhi.png';
import Riya from '../assets/team/Riya.png';
import sanya from '../assets/team/sanya.png';
import sanyaChair from '../assets/team/sanyaChair.png';
import Taran from '../assets/team/Taran.png';
// Removed Tushar imports
// import Tushar from '../assets/team/Tushar.png';
// import tusharChair from '../assets/team/tusharChair.png';
import vidyut from '../assets/team/vidyut.png';

// Import new Joint Secretary images
import JointSec_jpeg from '../assets/New team/Joint Sec.jpeg';
import JointSec_jpg from '../assets/New team/Joint Sec.jpg';


const Team = () => {

  const horizontalAnimation = {
  noFocus: { opacity: 0.8 }, 
  focus: {opacity: 1,scaleY:1.3, scaleX:1.3, zIndex:21}, 
  vp: {margin:"0px -70% 0px -48%"}, 
  duration: {duration:0.1},
  amount: "0.5"
}

  return (
    <div className='Team' >
        <div className='teamHeading'>Meet the Team</div>
        {/* You might want to add a sub-heading like "2024-25" if applicable */}
        <div className='teamCarousel' >
            
            <motion.div className='teamMember'
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}
              amount={'amount'}>
                <img src={diya} alt="Diya" />
                <div className="memberName">Diya</div>
            </motion.div>
            
            <motion.div className='teamMember'
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}
              amount={'amount'}
              >
                <img src={harshika} alt="Harshika" />
                <div className="memberName">Harshika</div>
            </motion.div>

            <motion.div className='teamMember'
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}>
                <img src={kashvi} alt="Kashvi" />
                <div className="memberName">Kashvi</div>
            </motion.div>

            <motion.div className='teamMember'
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}>
                <img src={mansha} alt="Mansha" />
                <div className="memberName">Mansha</div>
            </motion.div>
            
            <motion.div className='teamMember' 
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}
            >
              <img src={Mayank} alt="Mayank" />
              <div className="memberName">Mayank</div>
            </motion.div>

            <motion.div className='teamMember' 
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}
            >
              <img src={mukul} alt="Mukul" />
              <div className="memberName">Mukul</div>
            </motion.div>

            <motion.div className='teamMember'   
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}>
                <img src={nirbhay} alt="Nirbhay" />
                <div className="memberName">Nirbhay</div>
            </motion.div>

            <motion.div className='teamMember' 
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}>
                <img src={prachi} alt="Prachi" />
                <div className="memberName">Prachi</div>
            </motion.div>

            {/* Adding more members */}
            <motion.div className='teamMember' 
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}>
                <img src={ridhi} alt="Ridhi" />
                <div className="memberName">Ridhi</div>
            </motion.div>

            <motion.div className='teamMember' 
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}>
                <img src={Riya} alt="Riya" />
                <div className="memberName">Riya</div>
            </motion.div>

            <motion.div className='teamMember' 
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}>
                <img src={sanya} alt="Sanya" />
                <div className="memberName">Sanya</div>
            </motion.div>

            <motion.div className='teamMember' 
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}>
                <img src={sanyaChair} alt="Sanya Chair" /> 
                <div className="memberName">Sanya</div>
                <div className="memberRole">Chairperson</div> {/* Role inferred */}
            </motion.div>

            <motion.div className='teamMember' 
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}>
                <img src={Taran} alt="Taran" />
                <div className="memberName">Taran</div>
            </motion.div>

            {/* Tushar's entries removed */}
            
            <motion.div className='teamMember' 
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}>
                <img src={vidyut} alt="Vidyut" />
                <div className="memberName">Vidyut</div>
            </motion.div>
            
            {/* New Joint Secretary members with updated dummy names */}
            <motion.div className='teamMember'
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}
              amount={'amount'}>
                <img src={JointSec_jpeg} alt="New Joint Sec 1" />
                <div className="memberName">New Joint Sec 1</div>
                <div className="memberRole">Joint Secretary</div>
            </motion.div>

            <motion.div className='teamMember'
              
              variants={horizontalAnimation}
              initial= 'noFocus'
              whileInView='focus'
              viewport={horizontalAnimation.vp}
              transition={horizontalAnimation.duration}
              amount={'amount'}>
                <img src={JointSec_jpg} alt="New Joint Sec 2" />
                <div className="memberName">New Joint Sec 2</div>
                <div className="memberRole">Joint Secretary</div>
            </motion.div>
            
            {/* Adjusted dummy divs at the end for spacing */}
            <div  className='teamMember_dummy'></div>
            <div  className='teamMember_dummy'></div>
            <div  className='teamMember_dummy'></div>
            
        </div>
    </div>
  )
}

export default Team
