import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { deleteTankHistory, getUserTankHistory, saveTankHistory, deleteUserAccount } from "./db";
import { ENV } from "./_core/env";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
    deleteAccount: protectedProcedure.mutation(async ({ ctx }) => {
      // Delete user account and all associated data
      await deleteUserAccount(ctx.user.id);
      
      // Clear session cookie
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      
      return { success: true };
    }),
  }),

  stations: router({
    findE85: publicProcedure
      .input(
        z.object({
          lat: z.number(),
          lng: z.number(),
          radius: z.number().min(1).max(50).default(10),
          limit: z.number().min(1).max(50).default(20),
        })
      )
      .query(async ({ input }) => {
        const { lat, lng, radius, limit } = input;
        const url = new URL("https://developer.nrel.gov/api/alt-fuel-stations/v1.json");
        url.searchParams.set("api_key", ENV.nrelApiKey);
        url.searchParams.set("fuel_type", "E85");
        url.searchParams.set("latitude", String(lat));
        url.searchParams.set("longitude", String(lng));
        url.searchParams.set("radius", String(radius));
        url.searchParams.set("limit", String(limit));
        url.searchParams.set("status", "E");
        url.searchParams.set("access", "public");

        const res = await fetch(url.toString());
        if (!res.ok) {
          throw new Error("Failed to fetch station data");
        }
        const data = await res.json() as any;

        return (data.alt_fuel_stations ?? []).map((s: any) => ({
          id: s.id,
          name: s.station_name,
          address: s.street_address,
          city: s.city,
          state: s.state,
          zip: s.zip,
          phone: s.station_phone,
          lat: s.latitude,
          lng: s.longitude,
          distance: s.distance,
          accessTime: s.access_days_time,
          cards: s.cards_accepted,
          owner: s.owner_type_code,
        }));
      }),
  }),

  tankHistory: router({
    save: protectedProcedure
      .input(
        z.object({
          vehicleMake: z.string().optional(),
          vehicleModel: z.string().optional(),
          tankSize: z.number(),
          currentTankLevel: z.number(),
          currentEmix: z.number(),
          targetEmix: z.number(),
          pumpGasEthanol: z.number(),
          pumpGasOctane: z.number(),
          ethanolFuelPercent: z.number(),
          ethanolFuelOctane: z.number(),
          ethanolToAdd: z.number(),
          pumpGasToAdd: z.number(),
          resultingMix: z.number(),
          resultingOctane: z.number(),
          ethanolPrice: z.number().optional(),
          pumpGasPrice: z.number().optional(),
          totalCost: z.number().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        await saveTankHistory({
          userId: ctx.user.id,
          ...input,
        });
        return { success: true };
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      const history = await getUserTankHistory(ctx.user.id);
      return history;
    }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await deleteTankHistory(input.id, ctx.user.id);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
