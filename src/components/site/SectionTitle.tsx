import type { ReactNode } from 'react';

export default function SectionTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 className="h2 dot" id={id}>
      {children}
    </h2>
  );
}
