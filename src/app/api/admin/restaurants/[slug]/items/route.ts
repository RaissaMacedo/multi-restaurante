import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import {
  createItemService,
  getOwnedRestaurantBySlugService,
  listItemsService,
} from "@/lib/services/restaurants.service";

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
    const body = (await request.json()) as {
      categoryId?: string;
      name?: string;
      basePrice?: number | null;
    };

    if (!body.categoryId || !body.name?.trim()) {
      return NextResponse.json(
        { error: "categoryId and item name are required." },
        { status: 400 },
      );
    }

    const restaurant = await getOwnedRestaurantBySlugService(user.id, slug);
    if (!restaurant) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const allItems = await listItemsService(restaurant.id);

    const created = await createItemService(restaurant.id, {
      categoryId: body.categoryId,
      name: body.name.trim(),
      basePrice: typeof body.basePrice === "number" ? body.basePrice : null,
      sortOrder: allItems.length,
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unexpected error." },
      { status: 500 },
    );
  }
}
