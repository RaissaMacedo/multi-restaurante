import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import {
  getOwnedRestaurantBySlugService,
  updateItemService,
} from "@/lib/services/restaurants.service";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ slug: string; itemId: string }> },
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { slug, itemId } = await context.params;
    const body = (await request.json()) as {
      name?: string;
      basePrice?: number | null;
      isAvailable?: boolean;
    };

    const restaurant = await getOwnedRestaurantBySlugService(user.id, slug);
    if (!restaurant) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const updated = await updateItemService(restaurant.id, itemId, {
      name: body.name,
      basePrice: body.basePrice,
      isAvailable: body.isAvailable,
    });

    return NextResponse.json({ data: updated }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unexpected error." },
      { status: 500 },
    );
  }
}
