import { Link } from 'react-router-dom';
import '../App.css';

function Home(){
    return(
        <div className="home">
             <h1>AI-Powered Resume Analyzer</h1>
              <p>
               Analyze your resume, discover skill gaps,
               and prepare for your next interview.
              </p>

            <Link to="/register" className='get-started'>
                Get Started
            </Link>
            
        </div>
    );
}
export default Home;