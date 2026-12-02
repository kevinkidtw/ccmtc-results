import { prisma } from '@/lib/prisma';
import HomeContent from './components/HomeContent';
import { TOWN_NAMES } from '@/config/schoolTowns.mjs';

export const revalidate = 0; // Disable full page cache so it updates when a new post is added

// ?town=車城鄉：官網「服務範圍與教學成果」的鄉鎮卡連過來時預先篩選該鄉鎮。
export default async function HomePage({ searchParams }) {
  const { town } = await searchParams;
  const posts = await prisma.post.findMany({
    include: {
      photos: { take: 1, orderBy: { id: 'asc' } },
    },
    orderBy: {
      date: 'desc',
    },
  });

  return <HomeContent initialPosts={posts} initialTown={TOWN_NAMES.includes(town) ? town : '全部'} />;
}
