import { useNavigate } from "react-router";


const ErrorPage = () => {
    const navigate = useNavigate();
    const handleGoBack =()=>{
        navigate(-1);
    }
    return (
        <div className="p-40 text-center text-3xl font-bold">
            <h2>Oops!!</h2>
            <button className="mt-7 btn btn-warning" onClick={handleGoBack}>Go Back</button>
            {/* <Link to="/">Back to Home</Link> */}
        </div>
    );
};

export default ErrorPage;