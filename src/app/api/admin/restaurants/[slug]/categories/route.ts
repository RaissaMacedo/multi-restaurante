import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import { createCategoryService, getOwnedRestaurantBySlugService } from "@/lib/services/restaurants.service";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { slug } = await context.params;
    const body = (await request.json()) as { name?: string };

    if (!body.name?.trim()) {
      return NextResponse.json({ error: "Category name is required." }, { status: 400 });
    }

    const restaurant = await getOwnedRestaurantBySlugService(user.id, slug);
    if (!restaurant) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const created = await createCategoryService(restaurant.id, {
      name: body.name.trim(),
      sortOrder: restaurant.categories.length,
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unexpected error." },
      { status: 500 },
    );
  }
}
