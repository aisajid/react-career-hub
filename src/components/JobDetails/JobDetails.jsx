import { ToastContainer, toast } from 'react-toastify';
import moneyIcon from '../../assets/icons/money.png';
import phoneIcon from '../../assets/icons/phone.png';
import emailIcon from '../../assets/icons/email.png';
import locationIcon from '../../assets/icons/location2.png';
import calenderIcon from '../../assets/icons/calendar.png';
import bgLeft from '../../assets/images/bg1.png';
import bgRight from '../../assets/images/bg2.png';
import { useLoaderData, useParams } from 'react-router';
import { saveJobApplication } from '../../utility/localStorage';
import { Helmet, HelmetData } from 'react-helmet-async';

const JobDetails = () => {

    const jobs = useLoaderData();
    const { id } = useParams();

    const parseId = parseInt(id);

    const job = jobs.find(job => job.id === parseId );
    console.log(job);
    const { job_description, job_responsibility, educational_requirements, contact_information, experiences, salary, job_title } = job;
    const { address, email, phone } = contact_information;


    const handleApplyJob =() =>{
        toast("You have applied successfully")
        saveJobApplication(parseId);
    }

    return (
        <div className=''>
            <Helmet>
                <title>Career Hub | Job Details</title>
            </Helmet>
            <div className="py-32 bg-linear-to-r from-[#faf7ff] to-[#9873FF0D] mb-20 text-center relative">
                <img src={bgLeft} alt="" className='w-40 md:w-64 absolute bottom-0 left-0' />
                <img src={bgRight} alt="" className='w-40 md:w-64 absolute -top-20 right-0' />



                <h2 className="text-3xl font-extrabold">
                    Job Details
                </h2>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 px-2 mb-32 container mx-auto">
                <div className="text-[#757575] font-medium space-y-6 col-span-3">
                    <p><span className="text-black font-extrabold">Job Description:</span> {job_description} </p>
                    <p><span className="text-black font-extrabold">Job Responsibility:</span> {job_responsibility} </p>

                    <div>
                        <p className="mb-4 text-black font-extrabold">Educational Requirements:</p>
                        <p>{educational_requirements}</p>
                    </div>
                    <div>
                        <p className="mb-4 text-black font-extrabold">Experiences:</p>
                        <p>{experiences}</p>
                    </div>
                </div>
                <div className="mt-24 md:mt-0 md:col-span-2 md:ml-6">
                    <div className='rounded-lg bg-linear-to-r from-[#faf7ffcd] to-[#9873ff38] p-4 md:p-7'>
                        <div className="pb-7 border-b border-[#A3A3A3] mb-7">
                            <h4 className="text-[#1A1919] font-bold">Job Details</h4>
                        </div>
                        <ul className="pb-7 border-[#A3A3A3] text-lg font-medium text-[#757575]  mb-8 space-y-4">
                            <li className="flex gap-2 items-center"><img src={moneyIcon} alt="" className='w-5 h-5' /><span className="text-[#474747] font-bold">Salary :</span> {salary} (Per Month)</li>
                            <li className="flex gap-2 items-start ">
                                <div className='flex gap-2 items-center'><img src={calenderIcon} alt="" className='w-5 h-5' /><span className="whitespace-nowrap text-[#474747] font-bold">Job Title : </span></div>
                                <span className='whitespace-pre-wrap'>{job_title}</span></li>
                        </ul>


                        <div className="pb-7 border-b border-[#A3A3A3] mb-7">
                            <h4 className="text-[#1A1919] font-bold">Contact Information</h4>
                        </div>
                        <ul className="pb-7 border-[#A3A3A3] text-lg font-medium text-[#757575]  mb-8 space-y-4">
                            <li className="flex gap-2 items-center"><img src={phoneIcon} alt="" className='w-5 h-5' /><span className="text-[#474747] font-bold ">Phone : </span> {phone}</li>
                            <li className="flex gap-2 items-center"><img src={emailIcon} alt="" className=" w-5 h-5" /><span className="text-[#474747] font-bold">Email : </span> {email}</li>
                            <li className="flex gap-2 items-start">
                                <div className='flex gap-2 items-center'><img src={locationIcon} alt="" className='w-5 h-5' /><span className="text-[#474747] whitespace-nowrap font-bold">Address : </span></div>
                                <span className='ml-2 whitespace-pre-wrap'> {address}</span></li>
                        </ul>


                    </div>

                    <button onClick={handleApplyJob} className='btn text-white text-lg font-extrabold rounded-lg bg-linear-to-r from-[#7E90FE] to-[#9873FF] py-7 w-full mt-6'>Apply Now</button>


                </div>
            </div>
            <ToastContainer />
        </div>
    );
};

export default JobDetails;