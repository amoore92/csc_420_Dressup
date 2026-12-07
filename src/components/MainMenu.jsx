import StarButton from './StarButton.jsx';

export default function MainMenu({ ready, error, onStart }) {
  return (
    <div className="menu">
      <div className="menu-stars" aria-hidden="true">
        <StarButton className="menu-deco d1" />
        <StarButton className="menu-deco d2" />
        <StarButton className="menu-deco d3" />
        <StarButton className="menu-deco d4" />
      </div>
      <h1 className="menu-title">Dress Up!</h1>
      <p className="menu-subtitle">Let's get ready for the concert!</p>
      <button className="big-button" onClick={onStart} disabled={!ready}>
        {ready ? 'Start' : 'Loading…'}
      </button>
      {error && <p className="menu-error">Couldn’t load the art: {error.message}</p>}
    </div>
  );
}
