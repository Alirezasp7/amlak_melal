import './App.css';
import Client from './userPanels/Client';
import Consultant from './userPanels/Consultant';

function App() {
  
  const userType = 'client';

  if(userType === 'client' || userType === null) {
    console.log(typeof userType);
    return <Client/>
  }
  if(userType === 'consultant') {
    return <Consultant/>
  }
  else {
    return <h1>Error</h1>
  }
}

export default App;


