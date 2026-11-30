import bgLeft from '../../assets/images/bg1.png';
import bgRight from '../../assets/images/bg2.png';
import { Link, useLoaderData } from 'react-router';
import locationImg from '../../assets/icons/Location.png';
import salaryImg from '../../assets/icons/money.png';
import { useState } from 'react';
import { getStoredJobApplication } from '../../utility/localStorage';
import { MdOutlineArrowDropDown } from "react-icons/md";
import { Helmet } from 'react-helmet-async';


const AppliedJobs = () => {

    const jobs = useLoaderData();
    const [displayJobs, setDisplayJobs] = useState([]);
    
    const [appliedJobs] = useState(() => {

        const storedJobIds = getStoredJobApplication();

        if (jobs.length > 0) {
            const jobsApplied = jobs.filter(job => storedJobIds.includes(job.id));
            setDisplayJobs(jobsApplied);
            return jobsApplied;
        }
    });


    const handleFilter = filterText =>{
        if(filterText === 'All'){
            setDisplayJobs(appliedJobs);
        }
        else if (filterText === 'Remote'){
            const remoteJobs = appliedJobs.filter(job => job.remote_or_onsite === 'Remote');
            setDisplayJobs(remoteJobs);
        }
        else if (filterText === 'Onsite'){
            const onsiteJobs = appliedJobs.filter(job=> job.remote_or_onsite === 'Onsite');
            setDisplayJobs(onsiteJobs);
        }

    }



    return (
        <div>
            <Helmet>
                <title>Career Hub | Applied JObs</title>
            </Helmet>
            <div className="py-32 bg-linear-to-r from-[#faf7ff] to-[#9873FF0D] mb-20 text-center relative">
                <img src={bgLeft} alt="" className='w-40 md:w-64 absolute bottom-0 left-0' />
                <img src={bgRight} alt="" className='w-40 md:w-64 absolute -top-20 right-0' />
                <h2 className="text-3xl font-extrabold">
                    Applied Jobs : {appliedJobs.length}
                </h2>
            </div>

            <div className=' flex flex-col gap-6 container mx-auto py-10'>
                <div className='flex justify-end mx-4 mb-8'>

                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn m-1 text-xl font-semibold text-[#474747] rounded-lg px-5 py-6">Filter By<MdOutlineArrowDropDown></MdOutlineArrowDropDown> </div>
                        <ul tabIndex={-1} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm text-lg">
                            <li><a onClick={()=>handleFilter('All')}>All</a></li>
                            <li><a onClick={()=>handleFilter('Remote')}>Remote</a></li>
                            <li><a onClick={()=>handleFilter('Onsite')}>Onsite</a></li>
                        </ul>
                    </div>
                </div>
                {
                    displayJobs.map(job =>
                        <div key={job.id} className='flex flex-col md:flex-row text-left border-2 border-[#E8E8E8] p-4 md:p-7 rounded-lg justify-between items-center mx-4'>
                            <div className='flex flex-col md:flex-row items-center gap-5 md:gap-8'>
                                <img src={job.logo} alt="google" height={40} className='max-w-52 w-full' />

                                <div className='md:w-md'>
                                    <h4 className='text-2xl font-extrabold mt-8 mb-2 text-[#474747]'>{job.job_title}</h4>
                                    <p className='text-lg font-semibold text-[#757575] mb-4'>{job.company_name}</p>
                                    <div className='flex gap-4 items-center mb-4'>
                                        <button className=' btn rounded-lg border-2 border-purple-300 text-purple-400'>{job.remote_or_onsite}</button>
                                        <button className=' btn rounded-lg border-2 border-purple-300 text-purple-400'>{job.job_type}</button>
                                    </div>
                                    <div className='flex flex-col md:flex-row gap-6 text-[#757575] mb-6'>
                                        <li className='flex gap-2'><img src={locationImg} alt="" className='w-5 h-5' /> <span>{job.location}</span></li>
                                        <li className='flex gap-2'><img src={salaryImg} alt="" className='grayscale w-5 h-5' /><span>Salary : {job.salary}</span></li>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <Link to={`/jobs/${job.id}`}><button className='btn text-xl font-extrabold px-4 py-6 rounded-lg bg-linear-to-r from-[#7E90FE] to-[#9873FF] text-white'>View Details</button></Link>
                            </div>
                        </div>)
                }
            </div>


        </div>
    );
};

export default AppliedJobs;