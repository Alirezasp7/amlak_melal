import LogIn from './LogIn';
import SignUp from './SignUp';
import EditInfo from './EditInfo';

const AuthPage = () => {
    const userAuth = true;
    if(userAuth) {
        return <EditInfo/>
    }
    if(!userAuth){
        return <SignUp/>
    }
}

export default AuthPage;