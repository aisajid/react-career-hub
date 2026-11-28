// import googleImg from '../../assets/logo/google.png';
// import NetFlixImg from '../../assets/logo/netflix.png';
// import teslaImg from '../../assets/logo/tesla.png';


import { useEffect, useState } from 'react';
import Job from '../Job/Job';




const FeaturedJobs = () => {


    const [jobs, setJobs] = useState([]);
    // this is not the best way to lead show all data;
    const [dataLength, setDataLength] = useState(4);
    useEffect(()=>{
        fetch('jobs.json')
        .then(res => res.json())
        .then(data => setJobs(data));
    }, []);


    return (
        <div className='container mx-auto text-center mb-32 px-1'>
                <h3 className='text-4xl md:text-5xl font-extrabold mb-4'>Featured Jobs: {jobs.length}</h3>
                <p className='text-[#757575] font-medium mb-8 whitespace-pre-wrap'>Explore thousands of job opportunities with all the information you need. Its your future</p>

                {/* card container */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mx-2'>


                    {
                        jobs.slice(0, dataLength).map(job => <Job key={job.id} job={job} ></Job>)
                    }

                </div>

                <button onClick={()=>setDataLength(jobs.length)} className={dataLength === jobs.length? 'hidden': 'mt-10 btn text-white text-lg font-extrabold rounded-lg bg-linear-to-r from-[#7E90FE] to-[#9873FF] p-7'}>
                    See All Jobs
                </button>

            </div>
    );
};

export default FeaturedJobs;