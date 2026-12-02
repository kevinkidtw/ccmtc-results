import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// 刪除範本只限管理者（主站後台「教學成果」分頁帶 ?token=）。
// 新增範本（POST /api/templates）維持公開，教師在上傳頁可存自己的範本。
const isValidToken = (token) =>
  Boolean(process.env.ADMIN_TOKEN) && token === process.env.ADMIN_TOKEN;

export async function DELETE(request, { params }) {
  if (!isValidToken(request.nextUrl.searchParams.get('token'))) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await params;
  try {
    await prisma.template.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to delete template:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
