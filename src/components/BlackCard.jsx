import React from 'react'
import { FaArrowRight } from "react-icons/fa6";
import video from '../assets/video.mp4'

function BlackCard(){
    return (
        <div className='body-card' style={{display:"flex", flexDirection:"row" }}>
            <div className="card-left" style={{display:"flex",padding:"80px 0"}}>
     <div style={{maxWidth: "700px" , height:"750px" , backgroundColor:"#2B2929", marginTop: "50px"}}>
        <p style={{color:"#fff" , fontSize: "48px", marginBottom:"20px" , marginLeft:"80px",lineHeight:"1.2"}}>Everything <br></br> you and your <br></br>business need to work efficiently, <br></br> all in one place</p>
    <p style={{color:"#fff", fontSize:"18px", marginBottom:"20px",lineHeight:"1.6",marginLeft:"80px"}}>Collaborate seamlessly and deliver work faster from anywhere with Dropbox. Securely store your content, edit PDFs, share videos, sign documents, and review team actions - without leaving Dropbox.</p>
        <p style={{color:"#fff" , marginBottom:"35px", fontSize:"18px",marginLeft:"80px"}}>Need a plan just for you? <a href="#" style={{textDecoration:"underline", color:"#fff"}}>See plans for individuals</a>.</p>
   
   <button style={{ marginTop:"30px",marginLeft: "80px",backgroundColor:"#2e6df6" , color:"white" , border:"none" , padding:"15px 25px" , borderRadius:"8px" , fontSize:"18px" , cursor:"pointer"}}>
    Start free Teams trial<FaArrowRight />
    </button> <br></br>
    <a href='#' style={{ marginTop:"24px",display:"inline-block", textDecoration:"underline" ,  marginLeft:"80px",fontSize:"18px", color:"#fff",}}>or purchase now</a>
    </div>
        <div>
        </div>
            </div>

            {/* LEFT-CARD */}

        <div className="card-left" style={{display:"flex",padding:"80px 0"}}>
     <div style={{width: "1200px" , height:"750px" , backgroundColor:"#1E1919", marginTop: "50px"}}>
        <video src={video} autoPlay muted type="video/mp4" style={{width:"800px" , height:"800px", margin:"40px",}} /> 
    </div>
            </div>
           
        </div>
    )
}

export default BlackCard;