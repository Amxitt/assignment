

const AppBar = ({ status, onLogout }) => {
  return (
    <div className="appbar">
      <div>Auth System Demo</div>

      <div className="appbar-right">
        <div>{status}</div>
        <button onClick={onLogout}>Log out</button>
      </div>
    </div>
  );
};

export default AppBar;
