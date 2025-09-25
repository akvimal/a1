"use client"

import { useSession } from "next-auth/react"
import { SignOut } from "./sign-out"
import Image from "next/image"

export function AuthStatus() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return (
      <div className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-white"></div>
        <span>Loading...</span>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
        <p className="text-gray-600 dark:text-gray-400">Not signed in</p>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-green-50 dark:bg-green-900/20">
      {session.user?.image && (
        <Image
          src={session.user.image}
          alt="Profile"
          width={48}
          height={48}
          className="rounded-full"
        />
      )}
      <div className="flex-1">
        <p className="font-medium text-gray-900 dark:text-gray-100">
          Welcome, {session.user?.name || session.user?.email}!
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {session.user?.email}
        </p>
      </div>
      <SignOut />
    </div>
  )
}