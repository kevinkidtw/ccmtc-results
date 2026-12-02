import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAdmin } from '@/lib/adminAuth';

// 刪除範本只限管理者（主站後台登入 cookie，見 src/lib/adminAuth.js）。
// 新增範本（POST /api/templates）維持公開，教師在上傳頁可存自己的範本。

export async function DELETE(request, { params }) {
  if (!isAdmin(request)) {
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
