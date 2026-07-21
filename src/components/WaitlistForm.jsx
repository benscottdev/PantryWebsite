import { useState } from 'react';
import { CircleCheck, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function WaitlistForm({ variant = 'hero' }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | saving | done | error
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'saving') return;

    const value = email.trim().toLowerCase();
    if (!value.includes('@')) return;

    setStatus('saving');
    setError('');

    if (!supabase) {
      setError('Sign-ups are offline right now. Please try again later.');
      setStatus('error');
      return;
    }

    // No .select() on purpose: anon is granted INSERT only, so asking for the
    // row back would be refused by RLS and fail an otherwise good signup.
    const { error: insertError } = await supabase
      .from('waitlist')
      .insert({ email: value, source: variant });

    // 23505 is the unique violation on lower(email) — they're already on the
    // list, which is the outcome they wanted. Don't make them feel it failed.
    if (insertError && insertError.code !== '23505') {
      setError('Something went wrong. Please try again.');
      setStatus('error');
      return;
    }

    setStatus('done');
  };

  if (status === 'done') {
    return (
      <div className={variant === 'cta' ? 'waitlist-done--cta' : 'waitlist-done'}>
        <CircleCheck size={18} strokeWidth={2.25} />
        On the list. See you at launch.
      </div>
    );
  }

  return (
    <form
      className={variant === 'cta' ? 'waitlist-form waitlist-form--cta' : 'waitlist-form'}
      onSubmit={handleSubmit}
      noValidate={false}
    >
      <input
        type="email"
        placeholder="you@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="waitlist-form__input"
        disabled={status === 'saving'}
        aria-invalid={status === 'error'}
        required
      />
      <button type="submit" className="waitlist-form__button" disabled={status === 'saving'}>
        {status === 'saving' ? 'Joining…' : 'Join Waitlist'}
        <ArrowRight size={16} strokeWidth={2.5} />
      </button>
      {error && (
        <p className="waitlist-form__error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
