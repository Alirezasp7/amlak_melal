import LogIn from '../../auth/LogIn';
import ConsultantLogout from './ConsultantLogout';


const ConsultantNavi = () => {
    
    const consultantAuth = false;

    if(!consultantAuth) {
        return <LogIn />
    }
    if(consultantAuth) {
       return <ConsultantLogout />
    }
}

export default ConsultantNavi;