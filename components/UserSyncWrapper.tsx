"use client";

import { useMutation } from "convex/react";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import LoadingSpinner from "@/components/LoadingSpinner";
import streamClient from "@/lib/Stream";
import { throwDeprecation } from "process";
import { createToken } from "@/actions/createToken";

function UserSyncWrapper({ children }: { children: React.ReactNode }) {
  const { user, isLoaded: isUserLoaded } = useUser();
  const [isloading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Convex mutation to sync user

  const CreateOrUpdateUser = useMutation(api.users.upsertUser);

  const syncUser = useCallback(async () => {
    if (!user?.id) return;

    try {
      setIsLoading(true);
      setError(null);

      const tokenProider = async () => {
        if (!user?.id) {
          throw new Error("User is not authentcated");
        }

        const token = await createToken(user.id);
        return token;
      };

      // Save user to convex
      await CreateOrUpdateUser({
        userId: user.id,
        name:
          user.fullName ||
          user.firstName ||
          user.emailAddresses[0]?.emailAddress ||
          "Unknown User",
        email: user.emailAddresses[0].emailAddress || "",
        imageUrl: user.imageUrl || "",
      });

      // 2. Connect user to Stream

      await streamClient.connectUser(
        {
          id: user.id,
          name:
            user.fullName ||
            user.firstName ||
            user.emailAddresses[0]?.emailAddress ||
            "Unknown User",
          image: user.imageUrl || "",
        },
        tokenProider,
      );
    } catch (error) {
      console.error("Failed to sync user:", error);
      setError(error instanceof Error ? error.message : "Failed to sync user");
    } finally {
      setIsLoading(false);
    }
  }, [CreateOrUpdateUser, user]);

  const disconnectUser = useCallback(async () => {
    try {
      await streamClient.disconnectUser();
    } catch (err) {
      console.error("failed to disconnect user:", err);
    }
  }, []);

  useEffect(() => {
    if (!isUserLoaded) return;
    if (user) {
      syncUser();
    } else {
      disconnectUser();
      setIsLoading(false);
    }

    // cleanup function
    return () => {
      if (user) {
        disconnectUser();
      }
    };
  }, [user, isUserLoaded, syncUser, disconnectUser]);

  // Loading State

  if (!isUserLoaded || isloading) {
    return (
      <LoadingSpinner
        size="lg"
        message={!isUserLoaded ? "Loading...." : "Syncing user data..."}
        className="min-h-screen"
      />
    );
  }

  if (error) {
    return (
      <div className="flex-1 items-center justify-center bg-white px-6">
        <p className="text-red-500 text-lg font-semibold mb-2">Sync Error</p>
        <p className="text-gray-600 text-center mb-4"> {error} </p>
        <p className="text-gray-500 text-center text-sm">
          Please try restarting the app or contact support if the issue
          persists.
        </p>
      </div>
    );
  }

  return <div>{children}</div>;
}

export default UserSyncWrapper;
