import type { ReactNode } from 'react';
import Phrase from '@/components/site/Phrase';

export default function SectionTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 className="h2 dot" id={id}>
      <Phrase>{children}</Phrase>
    </h2>
  );
}
