import './design/Consultant.css';
import { Routes, Route, BrowserRouter as Router } from 'react-router-dom';
import ConsultantHome from '../consultant/ConsultantHome';
import ConsultantNavi from '../consultant/consultantAuth/ConsultantNavi';
import ConsultantNavbar from '../components/ConsultantNavbar';
import ConsultantList from '../consultant/ConsultantList';
import EditProfile from '../consultant/EditProfile';
import ConsultantDashboard from '../consultant/ConsultantDashboard';
import SignUp from '../auth/SignUp';
import LogIn from '../auth/LogIn';


function Consultant() {
  return (
    <Router>
      <div className='consultant'>
        <ConsultantNavbar />
        <Routes>
          <Route path='/' element={<ConsultantHome/>}/>
          <Route path='/ConsultantList' element={<ConsultantList/>}/>
          <Route path='/ConsultantNavi' element={<ConsultantNavi/>}/>
          <Route path='/SignUp' element={<SignUp/>}/>
          <Route path='/LogIn' element={<LogIn/>}/>
          <Route path='/ConsultantLougout/EditProfile' element={<EditProfile/>}/>
          <Route path='/ConsultantDashboard' element={<ConsultantDashboard/>}/>
          <Route path='/ConsultantLogout/EditProfile' element={<EditProfile/>}/>
        </Routes>
      </div>
    </Router>
  );
}

export default Consultant;
