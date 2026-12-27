import { useState } from 'react';
import MemoryGame from '../components/MemoryGame.jsx';
import ReadGame from '../components/ReadGame.jsx';

export default function SpelView() {
  const [game, setGame] = useState('memory');
  return (
    <div className="spel">
      <div className="page-head">
        <h1>Spel med bilderna</h1>
        <p className="lead">Barnet lär känna bilderna i lugn och ro, innan de behövs i ett schema. Säg ordet tränar läsning och tal.</p>
      </div>
      <div className="chips">
        <button className={'chip' + (game === 'memory' ? ' on' : '')} onClick={() => setGame('memory')}>Memory</button>
        <button className={'chip' + (game === 'read' ? ' on' : '')} onClick={() => setGame('read')}>Säg ordet</button>
      </div>
      {game === 'memory' ? <MemoryGame /> : <ReadGame />}
    </div>
  );
}