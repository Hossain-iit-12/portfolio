"use client";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { HiMiniCodeBracket } from "react-icons/hi2";






import React from 'react'

const HomePage = () => {
    return (
        <>

            <div className=' '>



                {/* <div className='relative  '>
            <img  className='h-80 w-100    top-0  absolute  right-[-120px] object-cover scale-220  origin-top-right ' src="/images/bgremoved.png" alt="" />
        </div> */}



                <div className='w-full h-[400px]'>
                    <div className='hero-section-image'></div>
                </div>

                <div className='flex   items-center justify-center'>

                    <div className=' items-center justify-center  w-300 border border-e-amber-50 rounded-2xl p-7'>


                        <div className='flex items-center justify-center'>
                            <img className='h-100 w-100' src="/images/banner-user-image-03.png" alt="" />
                        </div>

                        <div className='items-center justify-center  px-3 '>

                            <h3 className=' p-2 flex font-extrabold text-3xl items-center justify-center content-center '>
                                Jhon Lee
                            </h3>
                            <p className=' p-2 flex  text-2xl text-gray-400 items-center justify-center content-center '>
                                chief Operating Officer
                            </p>
                            <div className=' p-2 flex flex-col font-bold text-3xl items-center justify-center content-center '>
                                <div>Phone: +01234567890</div>
                                <div>Email: admin@example.com</div>
                            </div>

                            <div className="flex items-center justify-center gap-2 text-4xl ">
                                <FaInstagram />
                                <FaLinkedin />
                                <FaTwitter />
                                <FaFacebook />



                            </div>

                            <div className="flex items-center justify-center">
                                <button className="bg-amber-500 rounded-full h-18 w-70 text-xl font-bold px-3 mt-3">
                                    Download My CV
                                </button>
                            </div>
                        </div>


                    </div>



                </div>



                <div className='flex   items-center justify-center'>

                    <div className=' items-center justify-center h-auto w-300 border border-e-amber-50 rounded-2xl p-7'>



                        <div className="h-auto w-200">
                            <h1>About Me</h1>
                            <h1>Boost Business Strategic
                                Solutions with Us</h1>
                            <p>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem alias inventore neque quos repellat sapiente at vero nemo saepe iure animi natus suscipit molestiae, autem consequatur nostrum sunt eius aliquam deserunt expedita provident impedit consequuntur! Minus commodi dolorum, culpa deleniti, expedita iure molestiae autem eius, nostrum incidunt ut praesentium distinctio.
                            </p>

                            <p>
                                Hello! I'm Fatima, a passionate your profession, e.g., Web Developer, Graphic Designer, Data Analyst based in Dhaka. With a strong focus on creativity, innovation, and a commitment to continuous learning, I bring a unique blend of technical skills and artistic vision to each project I undertake
                            </p>
                            <h1>What I Do?</h1>

                            <div className="bg-gray-800 h-7 w-15 border-amber-400 p-4">

                                <div>
                                    <HiMiniCodeBracket />
                                    <h1>UX/UI Design</h1>
                                </div>
                                <p>Each one showcases my approach and dedication to detail, creativity</p>
                                {/* <p>Each one showcases my approach and dedication to detail, creativity</p> */}


                            </div>


                        </div>





                    </div>



                </div>




            </div>


        </>
    )
}

export default HomePage