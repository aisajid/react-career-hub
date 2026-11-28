import accountsImg from '../../assets/icons/accounts.png';
import CreativeImg from '../../assets/icons/creative.png';
import marketingImg from '../../assets/icons/marketing.png';
import chipImg from '../../assets/icons/chip.png';

const CategoryList = () => {
    return (
       <div className='container mx-auto text-center mb-32'>
                       <h3 className='text-4xl md:text-5xl font-extrabold mb-4'>Job Category List</h3>
                       <p className='text-[#757575] font-medium mb-8 whitespace-break-spaces'>Explore thousands of job opportunities with all the information you need. Its your future</p>
       
       
                       {/* card container */}
                       <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 text-left  px-4'>
                           {/* card 1 */}
                           <div className='bg-linear-to-r from-[#faf7ff] to-[#9873FF0D] p-10 rounded-lg'>
                               <img src={accountsImg} alt="" className='mb-8 rounded-lg w-12' />
                               <h4 className='mb-2 text-lg font-extrabold text-[#474747]'>Account & Finance</h4>
                               <p className='text-[#A3A3A3] font-medium'>300 Jobs Available</p>
                           </div>
                           {/* card 2 */}
                           <div className='bg-linear-to-r from-[#faf7ff] to-[#9873FF0D] p-10 rounded-lg'>
                               <img src={CreativeImg} alt="" className='mb-8 rounded-lg w-12' />
                               <h4 className='mb-2 text-lg font-extrabold text-[#474747]'>Creative Design</h4>
                               <p className='text-[#A3A3A3] font-medium'>100+ Jobs Available</p>
                           </div>
                           {/* card 3 */}
                           <div className='bg-linear-to-r from-[#faf7ff] to-[#9873FF0D] p-10 rounded-lg'>
                               <img src={marketingImg} alt="" className='mb-8 rounded-lg w-12' />
                               <h4 className='mb-2 text-lg font-extrabold text-[#474747]'>Marketing & Sales</h4>
                               <p className='text-[#A3A3A3] font-medium'>150 Jobs Available</p>
                           </div>
                           {/* card 4 */}
                           <div className='bg-linear-to-r from-[#faf7ff] to-[#9873FF0D] p-10 rounded-lg'>
                               <img src={chipImg} alt="" className='mb-8 rounded-lg w-12' />
                               <h4 className='mb-2 text-lg font-extrabold text-[#474747]'>Engineering Job</h4>
                               <p className='text-[#A3A3A3] font-medium'>224 Jobs Available</p>
                           </div>
       
                       </div>
                   </div>
    );
};

export default CategoryList;