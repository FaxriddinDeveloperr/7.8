import { memo } from 'react';
import Students from './pages'

const App = () => {
  return (
    <div className="App">
      <h2>
        <Students/>
      </h2>
    </div>
  );
};

export default memo(App);