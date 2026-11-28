import { Link } from 'react-router';
import locationImg from '../../assets/icons/Location.png';
import salaryImg from '../../assets/icons/money.png';

const Job = ({ job }) => {
    const {id, job_title, logo, company_name, job_type, remote_or_onsite,  location, salary} = job;

    return (
        <div>

            {/* card 1 */}
            <div className='text-left border-2 border-[#E8E8E8] p-6 md:p-10 rounded-lg bg-'>

                <img src={logo} alt="google" height={40} />

                <h4 className='text-xl md:text-2xl font-extrabold mt-8 mb-2 text-[#474747]'>{job_title}</h4>
                <p className='text-sm md:text-lg font-semibold text-[#757575] mb-4'>{company_name}</p>
                <div className='flex gap-4 items-center mb-4'>
                    <button className=' btn rounded-lg border-2 border-purple-300 text-purple-400'>{remote_or_onsite}</button>
                    <button className=' btn rounded-lg border-2 border-purple-300 text-purple-400'>{job_type}</button>
                </div>
                <ul className='flex gap-6 text-[#757575] mb-6'>
                    <li className='flex gap-2'><img src={locationImg} alt="" /> <span>{location}</span></li>
                    <li className='flex gap-2'><img src={salaryImg} alt="" className='grayscale' /><span>Salary : {salary}</span></li>
                </ul>

                <Link to={`/jobs/${id}`}><button className='btn text-xl font-extrabold px-4 py-6 rounded-lg bg-linear-to-r from-[#7E90FE] to-[#9873FF] text-white'>View Details</button></Link>
            </div>
        </div>
    );
};

export default Job;