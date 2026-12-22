import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { roasts } from '../content';

export function Roasts({ onChoose }: { onChoose: (roast: string) => void }) {
  return (
    <section className="section" id="roasts">
      <div className="container">
        <h2>Three roasts, all year</h2>
        <ul className="roasts">
          {roasts.map((r) => (
            <li key={r.name}>
              <Card padding={6} height="100%" className="roast">
                <h3 className="roast__name">{r.name}</h3>
                <p className="roast__level">{r.level}</p>
                <p>{r.taste}</p>
                <p className="roast__brew">{r.brew}</p>
                <Button size="lg" label={`Choose ${r.name}`} href="#build" onClick={() => onChoose(r.name)} />
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
