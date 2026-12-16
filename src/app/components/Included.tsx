import Icon from './Icon';
import { included } from '../lib/site';

export default function Included() {
  return (
    <div className="included">
      {included.map((i) => (
        <div key={i.title} className="included__item">
          <span className="included__check"><Icon name="check" size={16} /></span>
          <div>
            <strong>{i.title}</strong>
            <p>{i.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
