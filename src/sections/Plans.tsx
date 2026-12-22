import type { ReactNode } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Table, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow } from '@astryxdesign/core/Table';
import { bagCount, money, plans } from '../content';

type Plan = (typeof plans)[number];

const rows: { label: string; cell: (p: Plan) => ReactNode }[] = [
  { label: 'Each delivery', cell: (p) => `${bagCount(p.bags)}, ${p.weight}` },
  { label: 'Makes about', cell: (p) => `${p.cups} cups` },
  { label: 'Price per bag', cell: (p) => money(p.price / p.bags) },
];

export function Plans({ onChoose }: { onChoose: (planId: string) => void }) {
  const choose = (p: Plan) => (
    <Button size="lg" label={`Choose ${p.name}`} href="#build" onClick={() => onChoose(p.id)} />
  );

  return (
    <section className="band fibre" id="plans">
      <div className="container">
        <div className="head">
          <h2>How much do you drink?</h2>
          <p className="lead">Every plan can be paused, changed or cancelled.</p>
        </div>

        <div className="plans-table">
          <Table density="spacious" dividers="rows" aria-label="Plans compared">
            <TableHeader>
              <TableRow>
                <TableHeaderCell scope="col">Plan</TableHeaderCell>
                {plans.map((p) => (
                  <TableHeaderCell key={p.id} scope="col">
                    <span className="plan-name">{p.name}</span>
                  </TableHeaderCell>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell scope="row">Price per delivery</TableCell>
                {plans.map((p) => (
                  <TableCell key={p.id}><span className="plan-price">{money(p.price)}</span></TableCell>
                ))}
              </TableRow>
              {rows.map((r) => (
                <TableRow key={r.label}>
                  <TableCell scope="row">{r.label}</TableCell>
                  {plans.map((p) => <TableCell key={p.id}>{r.cell(p)}</TableCell>)}
                </TableRow>
              ))}
              <TableRow>
                <TableCell><span className="visually-hidden">Choose a plan</span></TableCell>
                {plans.map((p) => <TableCell key={p.id}>{choose(p)}</TableCell>)}
              </TableRow>
            </TableBody>
          </Table>
        </div>

        {/* Four columns do not fit a phone, so the same plans become cards. */}
        <ul className="plans-cards">
          {plans.map((p) => (
            <li key={p.id}>
              <Card padding={6} className="plan-card">
                <div className="plan-card__top">
                  <h3 className="plan-name">{p.name}</h3>
                  <p className="plan-price">{money(p.price)}</p>
                </div>
                <dl>
                  {rows.map((r) => (
                    <div key={r.label}><dt>{r.label}</dt><dd>{r.cell(p)}</dd></div>
                  ))}
                </dl>
                {choose(p)}
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
