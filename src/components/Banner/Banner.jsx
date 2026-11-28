
import userImg from '../../assets/images/user.png';



const Banner = () => {
    return (
            <div className='container flex flex-col md:flex-row items-center justify-around bg-linear-to-r from-[#faf7ff] to-[#9873FF0D] mx-auto mb-32 pt-10 md:p-0'>
                <div className='md:ml-5 md:max-w-2xl md:w-full p-4 md:px-0'>
                    <h2 className='text-4xl md:text-6xl font-extrabold  mb-6'>One Step <br />Closer To Your <br /> <span className="bg-linear-to-r from-[#7E90FE] to-[#9873FF] text-transparent bg-clip-text">Dream Job</span></h2>
                    <p className='text-[#757575] text-sm md:text-lg font-medium mb-8 md:max-w-xl whitespace-pre-wrap'>Explore thousands of job opportunities with all the information you need. Its your future. Come find it. Manage all your job application from start to finish.</p>
                    <button className='btn text-white text-lg font-extrabold rounded-lg bg-linear-to-r from-[#7E90FE] to-[#9873FF] p-7'>Get Start</button>
                </div>
                <div className="w-full max-w-2xl flex justify-center">
                    <img src={userImg} alt="img" className="md:max-w-2xl h-auto max-h-xl object-contain" />
                </div>
            </div>

    );
};

export default Banner;