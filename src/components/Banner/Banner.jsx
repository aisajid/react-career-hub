
import userImg from '../../assets/images/user.png';



const Banner = () => {
    return (
            <div className='container flex items-center justify-around bg-linear-to-r from-[#faf7ff] to-[#9873FF0D] mx-auto mb-32'>
                <div className='ml-5 max-w-2xl w-full' >
                    <h2 className=' text-6xl font-extrabold  mb-6'>One Step <br />Closer To Your <br /> <span className="bg-linear-to-r from-[#7E90FE] to-[#9873FF] text-transparent bg-clip-text">Dream Job</span></h2>
                    <p className='text-[#757575] text-lg font-medium mb-8 max-w-xl'>Explore thousands of job opportunities with all the information you need. Its your future. Come find it. Manage all your job application from start to finish.</p>
                    <button className='btn text-white text-lg font-extrabold rounded-lg bg-linear-to-r from-[#7E90FE] to-[#9873FF] p-7'>Get Start</button>
                </div>
                <div className="w-full max-w-2xl flex justify-center">
                    <img src={userImg} alt="img" className="max-w-2xl h-auto max-h-xl object-contain" />
                </div>
            </div>

    );
};

export default Banner;