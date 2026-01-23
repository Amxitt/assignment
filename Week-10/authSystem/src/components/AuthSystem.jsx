import  { useState } from 'react'
import StateAuth from './StateAuth';
import  ContextAuth  from './ContextAuth';

const AuthSystem = () => {
  const [useContextApi, setUseContextApi] = useState(false);

  return (
    <div className="AuthSys">
      <div className="toggle">
        <label>
          <input
            type="checkbox"
            checked={useContextApi}
            onChange={() => setUseContextApi(prev => !prev)}
          />
          {" "}Use Context API
        </label>
      </div>

      {useContextApi ? <ContextAuth /> : <StateAuth />}
    </div>
  )
}

export default AuthSystem