import { useRef, useState, type FormEvent } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Field } from '@astryxdesign/core/Field';
import { FormLayout } from '@astryxdesign/core/FormLayout';
import { RadioList, RadioListItem } from '@astryxdesign/core/RadioList';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { Selector } from '@astryxdesign/core/Selector';
import { TextInput } from '@astryxdesign/core/TextInput';
import { bagCount, grinds, intervals, money, plans, roasts, subscribeEndpoint } from '../content';

export type Order = { plan: string; roast: string };

export function Subscribe({ order, onOrder }: { order: Order; onOrder: (next: Partial<Order>) => void }) {
  const [grind, setGrind] = useState(grinds[0]);
  const [every, setEvery] = useState('2');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [result, setResult] = useState('');
  const [sending, setSending] = useState(false);
  const emailBox = useRef<HTMLDivElement>(null);

  const plan = plans.find((p) => p.id === order.plan)!;
  const interval = intervals.find((i) => i.value === every)!;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setResult('');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setEmailError('Enter an email address like name@example.com.');
      emailBox.current?.querySelector('input')?.focus();
      return;
    }
    if (!subscribeEndpoint) {
      setResult('Nothing was sent: this form is not connected yet.');
      return;
    }
    setSending(true);
    try {
      const res = await fetch(subscribeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: plan.id, roast: order.roast, grind, everyWeeks: Number(every), email: email.trim() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setResult(`Thanks. The next steps are on their way to ${email.trim()}.`);
    } catch {
      setResult('That did not go through. Try again in a minute.');
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section" id="build">
      <div className="container split split--form">
        <div className="split__text order">
          <h2>Build your subscription</h2>
          <div aria-live="polite" className="order__summary">
            <p className="order__line">
              {bagCount(plan.bags)} of {order.roast}, {grind === 'Whole bean' ? 'whole bean' : `ground for ${grind.toLowerCase()}`}, {interval.phrase}.
            </p>
            <p className="order__price">{money(plan.price)}</p>
            <p>per delivery</p>
          </div>
        </div>

        <form onSubmit={submit} noValidate>
          <FormLayout>
            <Field label="Bags per delivery" inputID="field-bags" isGroupLabel>
              <SegmentedControl label="Bags per delivery" size="lg" layout="fill" value={order.plan} onChange={(v) => onOrder({ plan: v })}>
                {plans.map((p) => <SegmentedControlItem key={p.id} value={p.id} label={bagCount(p.bags)} />)}
              </SegmentedControl>
            </Field>
            <RadioList label="Roast" value={order.roast} onChange={(v: string) => onOrder({ roast: v })}>
              {roasts.map((r) => <RadioListItem key={r.name} value={r.name} label={r.name} description={r.taste} />)}
            </RadioList>
            <Selector label="Grind" size="lg" options={grinds} value={grind} onChange={(v) => v && setGrind(v)} />
            <Field label="Deliver every" inputID="field-every" isGroupLabel>
              <SegmentedControl label="Deliver every" size="lg" layout="fill" value={every} onChange={setEvery}>
                {intervals.map((i) => <SegmentedControlItem key={i.value} value={i.value} label={i.label} />)}
              </SegmentedControl>
            </Field>
            <div ref={emailBox}>
              <TextInput
                label="Email address" type="email" size="lg" autoComplete="email" htmlName="email"
                value={email}
                onChange={(v) => { setEmail(v); setEmailError(''); }}
                status={emailError ? { type: 'error', message: emailError } : undefined}
              />
            </div>
            <Button type="submit" variant="primary" size="lg" label="Start my subscription" isLoading={sending} />
            <p role="status" className="form-result">{result}</p>
          </FormLayout>
        </form>
      </div>
    </section>
  );
}
