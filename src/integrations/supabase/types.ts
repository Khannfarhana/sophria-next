export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      bookings: {
        Row: {
          airport_fee: number
          base_fare: number | null
          cancellation_penalty: number | null
          cancellation_penalty_rate: number | null
          cancelled_at: string | null
          refund_amount: number | null
          stripe_refund_id: string | null
          created_at: string
          customer_id: string
          distance_km: number | null
          driver_id: string | null
          driver_payout: number | null
          markup_amount: number
          tax_amount: number
          dropoff_lat: number | null
          dropoff_lng: number | null
          dropoff_location: string
          duration_hours: number | null
          duration_min: number | null
          fare_estimate: number
          fare_change_reason: string | null
          flight_number: string | null
          id: string
          luggage_count: number | null
          otp_attempts: number
          otp_last_attempt_at: string | null
          passenger_count: number | null
          passenger_name: string | null
          passenger_phone: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          payment_mode: string
          deposit_amount: number | null
          balance_due: number | null
          balance_paid_at: string | null
          balance_method: string | null
          balance_payment_id: string | null
          pickup_lat: number | null
          pickup_lng: number | null
          trip_type: string
          pickup_datetime: string
          pickup_location: string
          previous_fare: number | null
          reference: string
          rejection_notes: string | null
          rejection_reason: string | null
          special_requests: string | null
          stops: Json
          authorized_at: string | null
          captured_at: string | null
          auth_expires_at: string | null
          start_otp: string | null
          status: Database["public"]["Enums"]["booking_status"]
          stripe_payment_id: string | null
          tip: number
          updated_at: string
          vehicle_id: string | null
        }
        Insert: {
          airport_fee?: number
          base_fare?: number | null
          cancellation_penalty?: number | null
          cancellation_penalty_rate?: number | null
          cancelled_at?: string | null
          refund_amount?: number | null
          stripe_refund_id?: string | null
          created_at?: string
          customer_id: string
          distance_km?: number | null
          driver_id?: string | null
          driver_payout?: number | null
          markup_amount?: number
          tax_amount?: number
          dropoff_lat?: number | null
          dropoff_lng?: number | null
          dropoff_location: string
          duration_hours?: number | null
          duration_min?: number | null
          fare_estimate?: number
          fare_change_reason?: string | null
          flight_number?: string | null
          id?: string
          luggage_count?: number | null
          otp_attempts?: number
          otp_last_attempt_at?: string | null
          passenger_count?: number | null
          passenger_name?: string | null
          passenger_phone?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          payment_mode?: string
          deposit_amount?: number | null
          balance_due?: number | null
          balance_paid_at?: string | null
          balance_method?: string | null
          balance_payment_id?: string | null
          pickup_lat?: number | null
          pickup_lng?: number | null
          pickup_datetime: string
          trip_type?: string
          pickup_location: string
          previous_fare?: number | null
          reference?: string
          rejection_notes?: string | null
          rejection_reason?: string | null
          special_requests?: string | null
          stops?: Json
          authorized_at?: string | null
          captured_at?: string | null
          auth_expires_at?: string | null
          start_otp?: string | null
          status?: Database["public"]["Enums"]["booking_status"]
          stripe_payment_id?: string | null
          tip?: number
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          airport_fee?: number
          base_fare?: number | null
          cancellation_penalty?: number | null
          cancellation_penalty_rate?: number | null
          cancelled_at?: string | null
          refund_amount?: number | null
          stripe_refund_id?: string | null
          created_at?: string
          customer_id?: string
          distance_km?: number | null
          driver_id?: string | null
          driver_payout?: number | null
          markup_amount?: number
          tax_amount?: number
          dropoff_lat?: number | null
          dropoff_lng?: number | null
          dropoff_location?: string
          duration_hours?: number | null
          duration_min?: number | null
          fare_estimate?: number
          fare_change_reason?: string | null
          flight_number?: string | null
          id?: string
          luggage_count?: number | null
          otp_attempts?: number
          otp_last_attempt_at?: string | null
          passenger_count?: number | null
          passenger_name?: string | null
          passenger_phone?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          payment_mode?: string
          deposit_amount?: number | null
          balance_due?: number | null
          balance_paid_at?: string | null
          balance_method?: string | null
          balance_payment_id?: string | null
          pickup_lat?: number | null
          pickup_lng?: number | null
          pickup_datetime?: string
          trip_type?: string
          pickup_location?: string
          previous_fare?: number | null
          reference?: string
          rejection_notes?: string | null
          rejection_reason?: string | null
          special_requests?: string | null
          stops?: Json
          authorized_at?: string | null
          captured_at?: string | null
          auth_expires_at?: string | null
          start_otp?: string | null
          status?: Database["public"]["Enums"]["booking_status"]
          stripe_payment_id?: string | null
          tip?: number
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_application_drafts: {
        Row: {
          application_type: string
          created_at: string
          doc_paths: Json
          form: Json
          nudged_at: string | null
          photo_path: string | null
          stage: string
          updated_at: string
          user_id: string
        }
        Insert: {
          application_type?: string
          created_at?: string
          doc_paths?: Json
          form?: Json
          nudged_at?: string | null
          photo_path?: string | null
          stage?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          application_type?: string
          created_at?: string
          doc_paths?: Json
          form?: Json
          nudged_at?: string | null
          photo_path?: string | null
          stage?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      driver_documents: {
        Row: {
          created_at: string
          doc_type: string
          driver_id: string
          file_url: string
          id: string
          notes: string | null
          status: Database["public"]["Enums"]["doc_status"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          doc_type: string
          driver_id: string
          file_url: string
          id?: string
          notes?: string | null
          status?: Database["public"]["Enums"]["doc_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          doc_type?: string
          driver_id?: string
          file_url?: string
          id?: string
          notes?: string | null
          status?: Database["public"]["Enums"]["doc_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_documents_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
        ]
      }
      drivers: {
        Row: {
          application_type: string | null
          city_of_residence: string | null
          commission_rate: number
          created_at: string
          experience_years: number
          id: string
          is_available: boolean
          is_verified: boolean
          languages_spoken: string | null
          licence_class: string | null
          license_number: string
          limo_plate: string | null
          province: string | null
          rating: number
          photo_url: string | null
          referral_name: string | null
          terms_accepted_at: string | null
          terms_version: string | null
          time_availability: string | null
          total_earnings: number
          updated_at: string
          user_id: string
          vehicle_class: string | null
          vehicle_make: string | null
          vehicle_model: string | null
          vehicle_year: number | null
          work_authorization: string | null
        }
        Insert: {
          application_type?: string | null
          city_of_residence?: string | null
          commission_rate?: number
          created_at?: string
          experience_years?: number
          id?: string
          is_available?: boolean
          is_verified?: boolean
          languages_spoken?: string | null
          licence_class?: string | null
          license_number: string
          limo_plate?: string | null
          province?: string | null
          rating?: number
          photo_url?: string | null
          referral_name?: string | null
          terms_accepted_at?: string | null
          terms_version?: string | null
          time_availability?: string | null
          total_earnings?: number
          updated_at?: string
          user_id: string
          vehicle_class?: string | null
          vehicle_make?: string | null
          vehicle_model?: string | null
          vehicle_year?: number | null
          work_authorization?: string | null
        }
        Update: {
          application_type?: string | null
          city_of_residence?: string | null
          commission_rate?: number
          created_at?: string
          experience_years?: number
          id?: string
          is_available?: boolean
          is_verified?: boolean
          languages_spoken?: string | null
          licence_class?: string | null
          license_number?: string
          limo_plate?: string | null
          province?: string | null
          rating?: number
          photo_url?: string | null
          referral_name?: string | null
          terms_accepted_at?: string | null
          terms_version?: string | null
          time_availability?: string | null
          total_earnings?: number
          updated_at?: string
          user_id?: string
          vehicle_class?: string | null
          vehicle_make?: string | null
          vehicle_model?: string | null
          vehicle_year?: number | null
          work_authorization?: string | null
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          booking_id: string
          created_at: string
          currency: string
          id: string
          status: Database["public"]["Enums"]["payment_status"]
          stripe_id: string | null
          updated_at: string
        }
        Insert: {
          amount: number
          booking_id: string
          created_at?: string
          currency?: string
          id?: string
          status?: Database["public"]["Enums"]["payment_status"]
          stripe_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          booking_id?: string
          created_at?: string
          currency?: string
          id?: string
          status?: Database["public"]["Enums"]["payment_status"]
          stripe_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vehicles: {
        Row: {
          base_rate: number
          capacity: number
          created_at: string
          description: string | null
          features: string[]
          hourly_rate: number | null
          id: string
          image_url: string | null
          is_active: boolean
          is_featured: boolean
          luggage: number
          min_fare: number | null
          name: string
          per_km_rate: number | null
          tariff_multiplier: number
          sort_order: number
          type: Database["public"]["Enums"]["vehicle_type"]
          updated_at: string
        }
        Insert: {
          base_rate: number
          capacity: number
          created_at?: string
          description?: string | null
          features?: string[]
          hourly_rate?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          is_featured?: boolean
          luggage?: number
          min_fare?: number | null
          name: string
          per_km_rate?: number | null
          tariff_multiplier?: number
          sort_order?: number
          type: Database["public"]["Enums"]["vehicle_type"]
          updated_at?: string
        }
        Update: {
          base_rate?: number
          capacity?: number
          created_at?: string
          description?: string | null
          features?: string[]
          hourly_rate?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          is_featured?: boolean
          luggage?: number
          min_fare?: number | null
          name?: string
          per_km_rate?: number | null
          tariff_multiplier?: number
          sort_order?: number
          type?: Database["public"]["Enums"]["vehicle_type"]
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      driver_decline_ride: { Args: { _booking_id: string }; Returns: undefined }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "customer" | "driver" | "admin"
      booking_status:
        | "pending"
        | "confirmed"
        | "driver_assigned"
        | "accepted"
        | "in_progress"
        | "completed"
        | "cancelled"
        | "rejected"
      doc_status: "pending" | "approved" | "rejected"
      payment_status: "pending" | "authorized" | "paid" | "refunded" | "failed"
      vehicle_type: "sedan" | "business" | "suv" | "limousine" | "party_bus"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["customer", "driver", "admin"],
      booking_status: [
        "pending",
        "confirmed",
        "driver_assigned",
        "accepted",
        "in_progress",
        "completed",
        "cancelled",
        "rejected",
      ],
      doc_status: ["pending", "approved", "rejected"],
      payment_status: ["pending", "authorized", "paid", "refunded", "failed"],
      vehicle_type: ["sedan", "business", "suv", "limousine", "party_bus"],
    },
  },
} as const
