export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type TableDefinition<Row, Insert, Update> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      restaurants: TableDefinition<
        {
          id: string;
          name: string;
          slug: string;
          whatsapp_phone: string;
          primary_color: string;
          menu_date_label: string;
          sort_order: number;
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          name: string;
          slug: string;
          whatsapp_phone: string;
          primary_color?: string;
          menu_date_label?: string;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        },
        {
          id?: string;
          name?: string;
          slug?: string;
          whatsapp_phone?: string;
          primary_color?: string;
          menu_date_label?: string;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        }
      >;
      menu_categories: TableDefinition<
        {
          id: string;
          restaurant_id: string;
          name: string;
          sort_order: number;
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          restaurant_id: string;
          name: string;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        },
        {
          id?: string;
          restaurant_id?: string;
          name?: string;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        }
      >;
      menu_items: TableDefinition<
        {
          id: string;
          restaurant_id: string;
          category_id: string;
          name: string;
          description: string | null;
          base_price: number | null;
          is_available: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          restaurant_id: string;
          category_id: string;
          name: string;
          description?: string | null;
          base_price?: number | null;
          is_available?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        },
        {
          id?: string;
          restaurant_id?: string;
          category_id?: string;
          name?: string;
          description?: string | null;
          base_price?: number | null;
          is_available?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        }
      >;
      order_sizes: TableDefinition<
        {
          id: string;
          restaurant_id: string;
          name: string;
          label: string | null;
          price_modifier: number;
          sort_order: number;
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          restaurant_id: string;
          name: string;
          label?: string | null;
          price_modifier?: number;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        },
        {
          id?: string;
          restaurant_id?: string;
          name?: string;
          label?: string | null;
          price_modifier?: number;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        }
      >;
      payment_methods: TableDefinition<
        {
          id: string;
          restaurant_id: string;
          name: string;
          sort_order: number;
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          restaurant_id: string;
          name: string;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        },
        {
          id?: string;
          restaurant_id?: string;
          name?: string;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        }
      >;
      restaurant_users: TableDefinition<
        {
          id: string;
          restaurant_id: string;
          user_id: string;
          role: string;
          created_at: string;
        },
        {
          id?: string;
          restaurant_id: string;
          user_id: string;
          role?: string;
          created_at?: string;
        },
        {
          id?: string;
          restaurant_id?: string;
          user_id?: string;
          role?: string;
          created_at?: string;
        }
      >;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
