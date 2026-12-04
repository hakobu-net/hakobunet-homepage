'use client';

import NavigationMenu from '../components/navigation-menu';

export default function NavigationMenuWrapper() {
  // isOpen の初期状態を渡すだけにする（サーバーから関数は渡さない）
  return <NavigationMenu isOpen={false} />;
}
